package com.aquasense;
import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.server.LocalServerPort;
import java.net.URI;
import java.net.http.*;
import static org.junit.jupiter.api.Assertions.*;
@SpringBootTest(webEnvironment=SpringBootTest.WebEnvironment.RANDOM_PORT,properties={
 "spring.datasource.url=jdbc:h2:mem:integration;DB_CLOSE_DELAY=-1"})
class ApiIntegrationTest {
 @LocalServerPort int port;
 final HttpClient client=HttpClient.newHttpClient();
 HttpResponse<String> request(String method,String path,String body) throws Exception {
  var builder=HttpRequest.newBuilder(URI.create("http://127.0.0.1:"+port+"/api"+path));
  builder.header("Content-Type","application/json");
  builder.method(method,body==null ? HttpRequest.BodyPublishers.noBody() : HttpRequest.BodyPublishers.ofString(body));
  return client.send(builder.build(),HttpResponse.BodyHandlers.ofString());
 }
 long id(String json) {
  var matcher=java.util.regex.Pattern.compile("\"id\":(\\d+)").matcher(json);
  assertTrue(matcher.find(),json); return Long.parseLong(matcher.group(1));
 }
 @Test void fullWorkflowAndValidation() throws Exception {
  var location=request("POST","/locations","{\"name\":\"Hostel A\",\"targetLitres\":100}");
  assertEquals(201,location.statusCode(),location.body()); long locationId=id(location.body());
  assertEquals(409,request("POST","/locations","{\"name\":\" hostel   a \",\"targetLitres\":100}").statusCode());
  String reading="{\"date\":\"2020-01-01\",\"locationId\":"+locationId+",\"usageLitres\":136}";
  var created=request("POST","/readings",reading);
  assertEquals(201,created.statusCode(),created.body()); assertTrue(created.body().contains("\"excess\":true"));
  long readingId=id(created.body());
  assertEquals(409,request("POST","/readings",reading).statusCode());
  var daily=request("GET","/analytics/daily?date=2020-01-01",null);
  assertEquals(200,daily.statusCode()); assertTrue(daily.body().contains("\"totalLitres\":136"),daily.body());
  assertEquals(200,request("GET","/analytics/history?from=2020-01-01&to=2020-01-03",null).statusCode());
  assertTrue(request("GET","/analytics/locations?from=2020-01-01&to=2020-01-03",null).body().contains("\"excessDays\":1"));
  assertEquals(200,request("PUT","/locations/"+locationId+"/target","{\"targetLitres\":200}").statusCode());
  assertTrue(request("GET","/readings?from=2020-01-01&to=2020-01-01",null).body().contains("\"excess\":false"));
  assertEquals(200,request("PUT","/readings/"+readingId,reading.replace("136","50")).statusCode());
  assertEquals(400,request("POST","/readings",reading.replace("136","-1")).statusCode());
  assertEquals(400,request("POST","/readings",reading.replace("136","1.001")).statusCode());
  assertEquals(400,request("POST","/readings",reading.replace("2020-01-01","2999-01-01")).statusCode());
  assertEquals(400,request("POST","/readings","{}").statusCode());
  assertEquals(400,request("POST","/readings","bad json").statusCode());
  assertEquals(400,request("GET","/analytics/daily?date=bad-date",null).statusCode());
  assertEquals(400,request("GET","/analytics/daily",null).statusCode());
  assertEquals(400,request("GET","/analytics/history?from=2020-02-01&to=2020-01-01",null).statusCode());
  assertEquals(404,request("PUT","/locations/999999/target","{\"targetLitres\":100}").statusCode());
  assertEquals(204,request("DELETE","/readings/"+readingId,null).statusCode());
  assertEquals(404,request("DELETE","/readings/"+readingId,null).statusCode());
  assertTrue(request("GET","/analytics/daily?date=2020-01-01",null).body().contains("\"reportingLocations\":0"));
 }
}

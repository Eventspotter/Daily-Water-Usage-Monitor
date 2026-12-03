package com.aquasense.data;
import com.aquasense.api.Models.Location;
import com.aquasense.core.WaterReading;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.sql.Date;
import java.sql.PreparedStatement;
import java.sql.Statement;
import java.util.List;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.stereotype.Repository;
@Repository
public class WaterRepository {
 private final JdbcTemplate jdbc;
 public WaterRepository(JdbcTemplate jdbc) { this.jdbc = jdbc; }
 public List<Location> locations() {
  return jdbc.query("SELECT * FROM locations ORDER BY id", (rs,n) -> new Location(rs.getLong("id"),rs.getString("name"),rs.getBigDecimal("target_litres")));
 }
 public long addLocation(String name, String key, BigDecimal target) {
  return insert("INSERT INTO locations(name,name_key,target_litres) VALUES(?,?,?)", name,key,target);
 }
 public int target(long id, BigDecimal target) { return jdbc.update("UPDATE locations SET target_litres=? WHERE id=?",target,id); }
 public long addReading(LocalDate date, long location, BigDecimal usage) {
  return insert("INSERT INTO water_readings(reading_date,location_id,usage_litres) VALUES(?,?,?)",Date.valueOf(date),location,usage);
 }
 public int updateReading(long id, LocalDate date, long location, BigDecimal usage) {
  return jdbc.update("UPDATE water_readings SET reading_date=?,location_id=?,usage_litres=? WHERE id=?",Date.valueOf(date),location,usage,id);
 }
 public int deleteReading(long id) { return jdbc.update("DELETE FROM water_readings WHERE id=?",id); }
 public List<WaterReading> readings(LocalDate from, LocalDate to) {
  return jdbc.query("SELECT * FROM water_readings WHERE reading_date BETWEEN ? AND ? ORDER BY reading_date,id",
   (rs,n) -> new WaterReading(rs.getLong("id"),rs.getDate("reading_date").toLocalDate(),rs.getBigDecimal("usage_litres"),rs.getLong("location_id")),Date.valueOf(from),Date.valueOf(to));
 }
 private long insert(String sql, Object... args) {
  var holder = new GeneratedKeyHolder();
  jdbc.update(connection -> {
   PreparedStatement statement = connection.prepareStatement(sql,Statement.RETURN_GENERATED_KEYS);
   for (int i=0;i<args.length;i++) statement.setObject(i+1,args[i]);
   return statement;
  },holder);
  return holder.getKey().longValue();
 }
}

package com.aquasense.api;
import java.util.Map;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.*;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;
import org.springframework.web.bind.MissingServletRequestParameterException;
import org.springframework.web.server.ResponseStatusException;
@RestControllerAdvice
public class ApiErrors {
 @ExceptionHandler(IllegalArgumentException.class)
 ResponseEntity<?> validation(IllegalArgumentException ex) { return error(400,ex.getMessage()); }
 @ExceptionHandler({HttpMessageNotReadableException.class,MethodArgumentTypeMismatchException.class,MissingServletRequestParameterException.class})
 ResponseEntity<?> malformed(Exception ex) { return error(400,"Provide valid JSON and required parameters; dates use YYYY-MM-DD and litres must be numeric"); }
 @ExceptionHandler(DataIntegrityViolationException.class)
 ResponseEntity<?> conflict(DataIntegrityViolationException ex) { return error(409,"Location name already exists, or a reading already exists for this location and date"); }
 @ExceptionHandler(ResponseStatusException.class)
 ResponseEntity<?> status(ResponseStatusException ex) { return error(ex.getStatusCode().value(),ex.getReason()); }
 private ResponseEntity<?> error(int status,String message) { return ResponseEntity.status(status).body(Map.of("status",status,"message",message)); }
}

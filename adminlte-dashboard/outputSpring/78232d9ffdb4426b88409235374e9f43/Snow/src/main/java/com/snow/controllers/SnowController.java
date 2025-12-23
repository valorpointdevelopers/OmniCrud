package com.snow.controllers;



import com.snow.entities.SnowEntity;

import com.snow.services.SnowService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/snow")
public class SnowController {

    @Autowired
    private SnowService snowService;

    // Crear una nueva entidad
    @PostMapping("/crearsnow")
    public ResponseEntity<SnowEntity>crearSnowEntity(@RequestBody SnowEntity snow) {
        SnowEntity nuevasnow = snowService.crearSnow(snow);
        return ResponseEntity.ok(nuevasnow);
    }

    // Obtener todas las entidades
    @GetMapping("/listarsnow")
    public ResponseEntity<List<SnowEntity>> obtenerSnowEntity() {
        List<SnowEntity> snow = snowService.obtenerSnow();

    return ResponseEntity.ok(snow);
}

// Obtener una entidad por ID
    @GetMapping("/obtenersnow/{id}")
    public ResponseEntity<SnowEntity>obtenerSnowPorId(@PathVariable Integer id) {
    return snowService.obtenerSnowPorId(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
}

// Actualizar una entidad
    @PutMapping("/actualizarsnow/{id}")
    public ResponseEntity<SnowEntity> actualizarSnow(@PathVariable Integer id, @RequestBody SnowEntity snowentity) {
        SnowEntity snowActualizada =snowService.actualizarSnow(id, snowentity);
        return ResponseEntity.ok(snowActualizada);
        }

// Eliminar una entidad
@DeleteMapping("/eliminarsnow/{id}")
public ResponseEntity<Void> eliminarSnowEntity(@PathVariable Integer id) {
        snowService.eliminarSnow(id);
        return ResponseEntity.noContent().build();
    }
            }
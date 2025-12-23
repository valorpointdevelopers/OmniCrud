package com.snow.entities;

import java.time.LocalDate;



import jakarta.persistence.*;
//[[nombre, tipo],[edad, int]]
@Entity
@Table(name = "snow")
public class SnowEntity {


        @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "idSnow", nullable = false)
    private Integer idSnow;

    @Column(name = "nombre", nullable = false)
    private String nombre;

    @Column(name = "fecha", nullable = false)
    private LocalDate fecha;

    @Column(name = "hora", nullable = false)
    private String hora;



    // Constructor vacío
    public SnowEntity() {
    }

    // Constructor con parámetros
    public SnowEntity(Integer idSnow, String nombre, LocalDate fecha, String hora) {
                this.idSnow = idSnow;
        this.nombre = nombre;
        this.fecha = fecha;
        this.hora = hora;
    }

    // Getters y Setters

        public Integer getIdSnow() {
        return idSnow;
    }

    public void setIdSnow(Integer idSnow) {
        this.idSnow = idSnow;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public LocalDate getFecha() {
        return fecha;
    }

    public void setFecha(LocalDate fecha) {
        this.fecha = fecha;
    }

    public String getHora() {
        return hora;
    }

    public void setHora(String hora) {
        this.hora = hora;
    }

}
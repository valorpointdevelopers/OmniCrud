package com.snow.services;




    import com.snow.entities.SnowEntity;

    import com.snow.repository.SnowRepository;

    import org.springframework.beans.factory.annotation.Autowired;
    import org.springframework.stereotype.Service;

    import java.util.List;
    import java.util.Optional;

    @Service
    public class SnowService {

        @Autowired
        private SnowRepository snowRepository;

        // Crear una nueva entidad
        public SnowEntity crearSnow(SnowEntity snowentity) {
            return snowRepository.save(snowentity);
        }

        // Obtener todas las entidades
        public List<SnowEntity> obtenerSnow() {
            return snowRepository.findAll();
        }

        // Obtener una entidad por ID
        public Optional<SnowEntity> obtenerSnowPorId(Integer id) {
            return snowRepository.findById(id);
        }

        // Actualizar una entidad
        public SnowEntity actualizarSnow(Integer id, SnowEntity snowActualizada) {
            SnowEntity snowExistente = snowRepository.findById(id).orElseThrow(() -> new RuntimeException("Snow no encontrada"));

                    snowExistente.setNombre(snowActualizada.getNombre());
        snowExistente.setFecha(snowActualizada.getFecha());
        snowExistente.setHora(snowActualizada.getHora());


            return snowRepository.save(snowExistente);
        }

        // Eliminar una entidad
        public void eliminarSnow(Integer id) {
            snowRepository.deleteById(id);
        }
    }
package com.mateinstyle.backend.web;

import com.mateinstyle.backend.model.Trap;
import com.mateinstyle.backend.repo.InMemoryTrapRepository;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/traps")
public class TrapController {

    private final InMemoryTrapRepository repo;

    public TrapController(InMemoryTrapRepository repo) {
        this.repo = repo;
    }

    @GetMapping
    public List<Trap> all() {
        return repo.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Trap> one(@PathVariable("id") Long id) {
        return repo.findById(id).map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Trap> create(@Valid @RequestBody Trap trap) {
        Trap saved = repo.save(trap);
        return ResponseEntity.ok(saved);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        boolean removed = repo.delete(id);
        return removed ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
    }
}

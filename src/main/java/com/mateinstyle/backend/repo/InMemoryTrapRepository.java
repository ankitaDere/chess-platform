package com.mateinstyle.backend.repo;

import com.mateinstyle.backend.model.Trap;
import jakarta.annotation.PostConstruct;
import org.springframework.stereotype.Repository;

import java.util.*;
import java.util.concurrent.atomic.AtomicLong;

@Repository
public class InMemoryTrapRepository {
    private final Map<Long, Trap> store = new LinkedHashMap<>();
    private final AtomicLong seq = new AtomicLong(0);

    @PostConstruct
    public void init() {
        // A few sample traps
        save(new Trap(null, "Fried Liver Attack", "Beginner",
                "Tactical shot against Two Knights Defense with early Nxf7 ideas.",
                "1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Ng5 d5 5.exd5 Nxd5 6.Nxf7",
                "r1bqkb1r/pppp1ppp/2n2n2/3n4/2BPP3/8/PPP2PPP/RNBQK1NR w KQkq - 0 7",
                ""));
        save(new Trap(null, "Scholar's Mate", "Beginner",
                "Fast mate attack on f7/f2.",
                "1.e4 e5 2.Bc4 Nc6 3.Qh5 Nf6 4.Qxf7#",
                "",
                ""));
        save(new Trap(null, "Legal's Mate", "Intermediate",
                "Sacrifice the queen for a swift mate with minor pieces.",
                "1.e4 e5 2.Nf3 Nc6 3.Bc4 d6 4.Nc3 Bg4 5.h3 Bh5 6.Nxe5 Bxd1 7.Bxf7+ Ke7 8.Nd5#",
                "",
                ""));
    }

    public List<Trap> findAll() {
        return new ArrayList<>(store.values());
    }

    public Optional<Trap> findById(Long id) {
        return Optional.ofNullable(store.get(id));
    }

    public Trap save(Trap trap) {
        if (trap.getId() == null) {
            trap.setId(seq.incrementAndGet());
        }
        store.put(trap.getId(), trap);
        return trap;
    }

    public boolean delete(Long id) {
        return store.remove(id) != null;
    }
}

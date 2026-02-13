package com.mateinstyle.backend.model;

public class Trap {
    private Long id;
    private String name;
    private String level; // Beginner / Intermediate / Advanced
    private String shortDescription;
    private String pgn; // sample PGN line to illustrate moves
    private String fen; // starting FEN for practice (optional)
    private String videoUrl; // optional reel/short link

    public Trap() {}

    public Trap(Long id, String name, String level, String shortDescription, String pgn, String fen, String videoUrl) {
        this.id = id;
        this.name = name;
        this.level = level;
        this.shortDescription = shortDescription;
        this.pgn = pgn;
        this.fen = fen;
        this.videoUrl = videoUrl;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getLevel() { return level; }
    public void setLevel(String level) { this.level = level; }
    public String getShortDescription() { return shortDescription; }
    public void setShortDescription(String shortDescription) { this.shortDescription = shortDescription; }
    public String getPgn() { return pgn; }
    public void setPgn(String pgn) { this.pgn = pgn; }
    public String getFen() { return fen; }
    public void setFen(String fen) { this.fen = fen; }
    public String getVideoUrl() { return videoUrl; }
    public void setVideoUrl(String videoUrl) { this.videoUrl = videoUrl; }
}

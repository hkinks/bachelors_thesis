package ee.era.ewis.model;

public class River {
    private Long id;
    private String name;
    private Float width;
    private Float length;
    private Float depth;
    private Location location;
    private int meanderIndex;

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public Float getWidth() {
        return width;
    }

    public Float getLength() {
        return length;
    }

    public Float getDepth() {
        return depth;
    }

    public Location getLocation() {
        return location;
    }

    public int getMeanderIndex() {
        return meanderIndex;
    }
}

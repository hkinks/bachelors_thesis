package ee.era.ewis.model;


/**
 * @author Hannes Kinks
 * Model for calculating the distance from a substance let in river, where it is thoroghly dispersed in a river
 */
public class RiverDDModel{
    public double calculateDD(River river, boolean centerInFlow){
        double distance;

        double dy = (river.getMeanderIndex()+1)*(Math.pow(10,(-3.547))*(Math.pow(river.getWidth()/river.getDepth(),1.378))*river.getDepth());

        //substance inflow from center
        if(centerInFlow){
            distance = 0.4 * Math.pow(river.getWidth(), 2)/dy;
        }
        //substance inflow from side
        else{
            distance = 0.1 * Math.pow(river.getWidth(),2)/dy;
        }
        return distance;
    }
}

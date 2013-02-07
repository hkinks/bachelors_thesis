package ee.era.ewis.model;


/**
 * @author Hannes Kinks
 * Model for calculating the distance from a substance let in river, where it is thoroghly dispersed in a river
 */
public class RiverDDModel{
    public float calculateDD(River river, boolean centerInFlow){
        float distance;

        float dy = (float) ((river.getMeanderIndex()+1)*(Math.pow(10,(-3.547))*(Math.pow(river.getWidth()/river.getDepth(),1.378))*river.getDepth()));

        //substance inflow from center
        if(centerInFlow){
            distance = (float) (0.4f * Math.pow(river.getWidth(), 2)/dy);
        }
        //substance inflow from side
        else{
            distance = (float) (0.1f * Math.pow(river.getWidth(),2)/dy);
        }
        return distance;
    }
}

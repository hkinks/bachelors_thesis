package ee.era.ewis.rest;

import javax.ws.rs.GET;
import javax.ws.rs.Path;
import javax.ws.rs.PathParam;
import javax.ws.rs.Produces;
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.net.MalformedURLException;
import java.net.URL;


/**
 * Proxy service for querying map feature info from geoserver.
 */
@Path("getfeatureinfo")
@Produces("application/json")
public class GetFeatureInfoResource {

    @GET
    @Path("layername={layername}/bbox={bbox}/height={height}/width={width}/x={x}/y={y}")
    public String getMapObject( @PathParam("layername") String layername,
                                         @PathParam("bbox") String bbox,
                                         @PathParam("height") int height,
                                         @PathParam("width") int width,
                                         @PathParam("x") int x,
                                         @PathParam("y") int y) throws MalformedURLException {
        URL url = new URL("http://ewis.servebeer.com/geoserver/ewis/wms?service=WMS"+
                "&version=1.1.0" +
                "&request=GetFeatureInfo" +
                "&layers=" + layername +
                "&query_layers=" + layername +
                "&styles=&bbox=" + bbox +
                "&feature_count=1" +
                "&height=" + height +
                "&width=" + width +
                "&format=image%2fpng" +
                "&info_format=text%2fhtml" +
                "&srs=epsg%3a4326" +
                "&x=" + x +
                "&y=" + y);

        /*Read url into output string*/
        String output = "";

        try {
            BufferedReader in = new BufferedReader(new InputStreamReader(url.openStream()));
            String inputLine;
            while((inputLine = in.readLine()) != null)
            output+=inputLine.toLowerCase();

        } catch (IOException e) {
            e.printStackTrace();
        }

        return output;
    }

}

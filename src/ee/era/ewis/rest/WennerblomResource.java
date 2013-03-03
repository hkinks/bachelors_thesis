package ee.era.ewis.rest;

import javax.ws.rs.GET;
import javax.ws.rs.Path;
import javax.ws.rs.Produces;

@Path("wennerblom")
@Produces("application/json")
public class WennerblomResource {
    @GET
    @Path("calculate" +
            "/inflow={inflow}" +
            "/mi={mi}" +
            "/width={width}" +
            "/depth={depth}")
    public String calculate(){
        return "";
    }
}

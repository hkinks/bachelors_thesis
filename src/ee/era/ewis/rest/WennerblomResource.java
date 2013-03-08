package ee.era.ewis.rest;

import ee.era.ewis.model.WennerblomModel;
import ee.era.ewis.model.testModels.Keila1;
import org.json.JSONException;
import org.json.JSONStringer;
import org.json.JSONWriter;

import javax.ws.rs.GET;
import javax.ws.rs.Path;
import javax.ws.rs.PathParam;
import javax.ws.rs.Produces;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Iterator;

@Path("wennerblom")
@Produces("application/json")
public class WennerblomResource {
    @GET
    @Path("sample/{sample}")
    public String getSample(@PathParam("sample") String sample) throws JSONException, NoSuchMethodException {
        if (sample.equals("keila1")) {
            Keila1 keila1 = new Keila1();
            JSONStringer stringer = (JSONStringer) new JSONStringer()
                    .object()
                        .key("B2")
                        .value(keila1.getB2())
                        .key("B3")
                        .value(keila1.getB3())
                        .key("B4")
                        .value(keila1.getB4())
                        .key("B5")
                        .value(keila1.getB5())
                        .key("B7")
                        .value(keila1.getB7())
                        .key("B8")
                        .value(keila1.getB8())
                        .key("B9")
                        .value(keila1.getB9())
                        .key("B10")
                        .value(keila1.getB10())
                        .key("B11")
                        .value(keila1.getB11())
                        .key("B12")
                        .value(keila1.getB12())
                        .key("B13")
                        .value(keila1.getB13())
                        .key("B14")
                        .value(keila1.getB14())
                        .key("B15")
                        .value(keila1.getB15())
                        .key("B17")
                        .value(keila1.getB17())
                        .key("B18")
                        .value(keila1.getB18())
                        .key("B34")
                        .value(keila1.getB34())
                        .key("B35")
                        .value(keila1.getB35())
                        .key("B36")
                        .value(keila1.getB36())
                        .key("B37")
                        .value(keila1.getB37())
                        .key("B38")
                        .value(keila1.getB38())
                        .key("B39")
                        .value(keila1.getB39())
                        .key("B40")
                        .value(keila1.getB40())
                        .key("B41")
                        .value(keila1.getB41())
                        .key("B42")
                        .value(keila1.getB42())
                        .key("B43")
                        .value(keila1.getB43())
                        .key("B44")
                        .value(keila1.getB44())
                        .key("B47")
                        .value(keila1.getB47())
                        .key("B48")
                        .value(keila1.getB48())
                        .key("B49")
                        .value(keila1.getB49())
                        .key("B50")
                        .value(keila1.getB50())
                        .key("B51")
                        .value(keila1.getB51())
                        .key("B52")
                        .value(keila1.getB52())
                        .key("B53")
                        .value(keila1.getB53())
                        .key("B54")
                        .value(keila1.getB54())
                        .key("B55")
                        .value(keila1.getB55())
                        .key("B56")
                        .value(keila1.getB56())
                        .key("B57")
                        .value(keila1.getB57())
                        .key("B58")
                        .value(keila1.getB58())
                        .key("B59")
                        .value(keila1.getB59())
                        .key("B60")
                        .value(keila1.getB60())
                        .key("B61")
                        .value(keila1.getB61())
                        .key("B62")
                        .value(keila1.getB62())
                        .key("B63")
                        .value(keila1.getB63())
                        .key("B64")
                        .value(keila1.getB64())
                        .key("B65")
                        .value(keila1.getB65())
                        .key("B66")
                        .value(keila1.getB66())
                        .key("B68")
                        .value(keila1.getB68())
                        .key("B69")
                        .value(keila1.getB69())
                        .key("B70")
                        .value(keila1.getB70())
                        .key("B71")
                        .value(keila1.getB71())
                        .key("B72")
                        .value(keila1.getB72())
                    .endObject();
            return stringer.toString();
        }
        return "Sample not found";
    }

    @GET
    @Path("calc/{data}")
    public String calculate(@PathParam("data") String data) throws JSONException {
        WennerblomModel model = new WennerblomModel();
        ArrayList<String> dataArray =  new ArrayList<String>(Arrays.asList(data.split("&")));
        Iterator<String> iterator = dataArray.iterator();

        model.setB2(String.valueOf(iterator.next()));
        model.setB3(Integer.parseInt(iterator.next()));
        model.setB4(Double.parseDouble(iterator.next()));
        model.setB5(Double.parseDouble(iterator.next()));
        model.setB7(Double.parseDouble(iterator.next()));
        model.setB8(Double.parseDouble(iterator.next()));
        model.setB9(Double.parseDouble(iterator.next()));
        model.setB10(Double.parseDouble(iterator.next()));
        model.setB11(Double.parseDouble(iterator.next()));
        model.setB12(Double.parseDouble(iterator.next()));
        model.setB13(Double.parseDouble(iterator.next()));
        model.setB14(Double.parseDouble(iterator.next()));
        model.setB15(Double.parseDouble(iterator.next()));
        model.setB17(Double.parseDouble(iterator.next()));
        model.setB18(Double.parseDouble(iterator.next()));
        model.setB34(Double.parseDouble(iterator.next()));
        model.setB35(Double.parseDouble(iterator.next()));
        model.setB36(Double.parseDouble(iterator.next()));
        model.setB37(Double.parseDouble(iterator.next()));
        model.setB38(Double.parseDouble(iterator.next()));
        model.setB39(Double.parseDouble(iterator.next()));
        model.setB40(Double.parseDouble(iterator.next()));
        model.setB41(Double.parseDouble(iterator.next()));
        model.setB42(Double.parseDouble(iterator.next()));
        model.setB43(Double.parseDouble(iterator.next()));
        model.setB44(Double.parseDouble(iterator.next()));
        model.setB47(Double.parseDouble(iterator.next()));
        model.setB48(Double.parseDouble(iterator.next()));
        model.setB49(Double.parseDouble(iterator.next()));
        model.setB50(Double.parseDouble(iterator.next()));
        model.setB51(Double.parseDouble(iterator.next()));
        model.setB52(Double.parseDouble(iterator.next()));
        model.setB53(Double.parseDouble(iterator.next()));
        model.setB54(Double.parseDouble(iterator.next()));
        model.setB55(Double.parseDouble(iterator.next()));
        model.setB56(Double.parseDouble(iterator.next()));
        model.setB57(Double.parseDouble(iterator.next()));
        model.setB58(Double.parseDouble(iterator.next()));
        model.setB59(Double.parseDouble(iterator.next()));
        model.setB60(Double.parseDouble(iterator.next()));
        model.setB61(Double.parseDouble(iterator.next()));
        model.setB62(Double.parseDouble(iterator.next()));
        model.setB63(Double.parseDouble(iterator.next()));
        model.setB64(Double.parseDouble(iterator.next()));
        model.setB65(Double.parseDouble(iterator.next()));
        model.setB66(Double.parseDouble(iterator.next()));
        model.setB68(Double.parseDouble(iterator.next()));
        model.setB69(Double.parseDouble(iterator.next()));
        model.setB70(Double.parseDouble(iterator.next()));
        model.setB71(Double.parseDouble(iterator.next()));
        model.setB72(Double.parseDouble(iterator.next()));

        JSONStringer stringer = (JSONStringer) new JSONStringer()
                .object()
                    .key("N9")
                    .value(roundDec(model.getN9()))
                    .key("N9p")
                    .value(roundDec(model.getN9() * 100 / model.getN21()))
                    .key("P9")
                    .value(roundDec(model.getP9()))
                    .key("P9p")
                    .value(roundDec(model.getP9() * 100 / model.getP21()))
                    .key("N10")
                    .value(roundDec(model.getN10()))
                    .key("N10p")
                    .value(roundDec(model.getN10() * 100 / model.getN21()))
                    .key("P10")
                    .value(roundDec(model.getP10()))
                    .key("P10p")
                    .value(roundDec(model.getP10() * 100 / model.getP21()))
                    .key("N11")
                    .value(roundDec(model.getN11()))
                    .key("N11p")
                    .value(roundDec(model.getN11() * 100 / model.getN21()))
                    .key("P11")
                    .value(roundDec(model.getP11()))
                    .key("P11p")
                    .value(roundDec(model.getP11() * 100 / model.getP21()))
                    .key("N12")
                    .value(roundDec(model.getN12()))
                    .key("N12p")
                    .value(roundDec(model.getN12() * 100 / model.getN21()))
                    .key("P12")
                    .value(roundDec(model.getP12()))
                    .key("P12p")
                    .value(roundDec(model.getP12() * 100 / model.getP21()))
                    .key("N13")
                    .value(roundDec(model.getN13()))
                    .key("N13p")
                    .value(roundDec(model.getN13() * 100 / model.getN21()))
                    .key("P13")
                    .value(roundDec(model.getP13()))
                    .key("P13p")
                    .value(roundDec(model.getP13() * 100 / model.getP21()))
                    .key("N14")
                    .value(roundDec(model.getN14()))
                    .key("N14p")
                    .value(roundDec(model.getN14() * 100 / model.getN21()))
                    .key("P14")
                    .value(roundDec(model.getP14()))
                    .key("P14p")
                    .value(roundDec(model.getP14() * 100 / model.getP21()))
                    .key("N15")
                    .value(roundDec(model.getN15()))
                    .key("N15p")
                    .value(roundDec(model.getN15() * 100 / model.getN21()))
                    .key("P15")
                    .value(roundDec(model.getP15()))
                    .key("P15p")
                    .value(roundDec(model.getP15() * 100 / model.getP21()))
                    .key("N16")
                    .value(roundDec(model.getN16()))
                    .key("N16p")
                    .value(roundDec(model.getN16() * 100 / model.getN21()))
                    .key("P16")
                    .value(roundDec(model.getP16()))
                    .key("P16p")
                    .value(roundDec(model.getP16() * 100 / model.getP21()))
                    .key("N17")
                    .value(roundDec(model.getN17()))
                    .key("N17p")
                    .value(roundDec(model.getN17() * 100 / model.getN21()))
                    .key("P17")
                    .value(roundDec(model.getP17()))
                    .key("P17p")
                    .value(roundDec(model.getP17() * 100 / model.getP21()))
                    .key("N18")
                    .value(roundDec(model.getN18()))
                    .key("N18p")
                    .value(roundDec(model.getN18() * 100 / model.getN21()))
                    .key("P18")
                    .value(roundDec(model.getP18()))
                    .key("P18p")
                    .value(roundDec(model.getP18() * 100 / model.getP21()))
                    .key("N19")
                    .value(roundDec(model.getN19()))
                    .key("N19p")
                    .value(roundDec(model.getN19() * 100 / model.getN21()))
                    .key("P19")
                    .value(roundDec(model.getP19()))
                    .key("P19p")
                    .value(roundDec(model.getP19() * 100 / model.getP21()))
                    .key("N20")
                    .value(roundDec(model.getN20()))
                    .key("N20p")
                    .value(roundDec(model.getN20() * 100 / model.getN21()))
                    .key("P20")
                    .value(roundDec(model.getP20()))
                    .key("P20p")
                    .value(roundDec(model.getP20() * 100 / model.getP21()))
                    .key("N21")
                    .value(roundDec(model.getN21()))
                    .key("N21p")
                    .value(100)
                    .key("P21")
                    .value(roundDec(model.getP21()))
                    .key("P21p")
                    .value(100)

                    .key("N30")
                    .value(roundDec(model.getN30()))
                    .key("N30p")
                    .value(roundDec(model.getN30() * 100 / model.getN36()))
                    .key("P30")
                    .value(roundDec(model.getP30()))
                    .key("P30p")
                    .value(roundDec(model.getP30() * 100 / model.getP36()))
                    .key("N31")
                    .value(roundDec(model.getN31()))
                    .key("N31p")
                    .value(roundDec(model.getN31() * 100 / model.getN36()))
                    .key("P31")
                    .value(roundDec(model.getP31()))
                    .key("P31p")
                    .value(roundDec(model.getP31() * 100 / model.getP36()))
                    .key("N32")
                    .value(roundDec(model.getN32()))
                    .key("N32p")
                    .value(roundDec(model.getN32() * 100 / model.getN36()))
                    .key("P32")
                    .value(roundDec(model.getP32()))
                    .key("P32p")
                    .value(roundDec(model.getP32() * 100 / model.getP36()))
                    .key("N33")
                    .value(roundDec(model.getN33()))
                    .key("N33p")
                    .value(roundDec(model.getN33() * 100 / model.getN36()))
                    .key("P33")
                    .value(roundDec(model.getP33()))
                    .key("P33p")
                    .value(roundDec(model.getP33() * 100 / model.getP36()))
                    .key("N34")
                    .value(roundDec(model.getN34()))
                    .key("N34p")
                    .value(roundDec(model.getN34() * 100 / model.getN36()))
                    .key("P34")
                    .value(roundDec(model.getP34()))
                    .key("P34p")
                    .value(roundDec(model.getP34() * 100 / model.getP36()))
                    .key("N36")
                    .value(roundDec(model.getN36()))
                    .key("N36p")
                    .value(roundDec(model.getN36() * 100 / model.getN58()))
                    .key("P36")
                    .value(roundDec(model.getP36()))
                    .key("P36p")
                    .value(roundDec(model.getP36() * 100 / model.getP58()))



                .key("N40")
                    .value(roundDec(model.getN40()))
                    .key("N41")
                    .value(roundDec(model.getN41()))
                    .key("N42")
                    .value(roundDec(model.getN42()))
                    .key("N43")
                    .value(roundDec(model.getN43()))
                    .key("N44")
                    .value(roundDec(model.getN44()))
                    .key("N45")
                    .value(roundDec(model.getN45()))
                    .key("N46")
                    .value(roundDec(model.getN46()))
                    .key("N47")
                    .value(roundDec(model.getN47()))
                    .key("N49")
                    .value(roundDec(model.getN49()))
                    .key("N50")
                    .value(roundDec(model.getN50()))
                    .key("N51")
                    .value(roundDec(model.getN51()))
                    .key("N52")
                    .value(roundDec(model.getN52()))
                    .key("N53")
                    .value(roundDec(model.getN53()))

                .endObject();
        return stringer.toString();
    }

    private double roundDec(double a) {
        return Math.round(a*100.0)/100.0;
    }


}
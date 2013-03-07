/*design elements, windows, buttons etc*/
$(function(){

    /*näidisandmete pärimine*/
    function getSample(sample) {
        $.ajax({
            type: "GET",
            url: "rest/wennerblom/sample/" + sample,
            dataType: "json",
            success: function(result){
                $("#B2").val(result.B2);
                $("#B3").val(result.B3);
                $("#B4").val(result.B4);
                $("#B5").val(result.B5);
                $("#B7").val(result.B7);
                $("#B8").val(result.B8);
                $("#B9").val(result.B9);
                $("#B10").val(result.B10);
                $("#B11").val(result.B11);
                $("#B12").val(result.B12);
                $("#B13").val(result.B13);
                $("#B14").val(result.B14);
                $("#B15").val(result.B15);
                $("#B17").val(result.B17);
                $("#B18").val(result.B18);
                $("#B34").val(result.B34);
                $("#B35").val(result.B35);
                $("#B36").val(result.B36);
                $("#B37").val(result.B37);
                $("#B38").val(result.B38);
                $("#B39").val(result.B39);
                $("#B40").val(result.B40);
                $("#B41").val(result.B41);
                $("#B42").val(result.B42);
                $("#B43").val(result.B43);
                $("#B44").val(result.B44);
                $("#B47").val(result.B47);
                $("#B48").val(result.B48);
                $("#B49").val(result.B49);
                $("#B50").val(result.B50);
                $("#B51").val(result.B51);
                $("#B52").val(result.B52);
                $("#B53").val(result.B53);
                $("#B54").val(result.B54);
                $("#B55").val(result.B55);
                $("#B56").val(result.B56);
                $("#B57").val(result.B57);
                $("#B58").val(result.B58);
                $("#B59").val(result.B59);
                $("#B60").val(result.B60);
                $("#B61").val(result.B61);
                $("#B62").val(result.B62);
                $("#B63").val(result.B63);
                $("#B64").val(result.B64);
                $("#B65").val(result.B65);
                $("#B66").val(result.B66);
                $("#B68").val(result.B68);
                $("#B69").val(result.B69);
                $("#B70").val(result.B70);
                $("#B71").val(result.B71);
                $("#B72").val(result.B72);
            }
        });
    }

	/*alguses peidetavad aknad*/
	$("#window-riverdd").hide();
	$("#window-wennerblom").hide();
	$("#window-rivers").hide();

	/*Lohistatavad aknad*/
	$( "#window-map" ).draggable({ snap: true, handle: ".handler", containment: "#desktop", scroll: false});
	$( "#window-riverdd" ).draggable({ snap: true, handle: ".handler", containment: "#desktop", scroll: false});
	$( "#window-wennerblom" ).draggable({ snap: true, handle: ".handler", containment: "#desktop", scroll: false});

	/*resizable windows*/
	$( "#window-wennerblom" ).resizable({alsoResize: "#window-wennerblom #wb-table",
		maxWidth: 500,
		minWidth: 500});

	$( "#window-map" ).resizable({alsoResize: "#map"});
	$( "#map" ).resizable();

	/*Nupu alla vajutades stiili muutmine*/
	$(".module-button").click(function(){
		$(this).toggleClass("selected");
	});

	/*Moodulite nupud*/
    $("#bt_module_map").click(function(){
    	$("#window-map").toggle();
    });
    $("#bt_module_1").click(function(){
    	$("#window-riverdd").toggle();
    });

    $("#bt_module_2").click(function(){
    	$("#window-wennerblom").toggle();
        $(".wb-results").toggle();
        getSample("keila1");
    });

    $("#bt_rivers").click(function(){
    	$("#window-rivers").toggle();

		/*force tiling */
        if($("#window-rivers").is(":visible")){
        	$("#window-map").css("width","85%");
        	$("#map").css("width","100%");
        } else {
        	$("#window-map").css("width","100%");
			$("#map").css("width","100%");
        }
    });

    /*Aktiivse akna esiletoomine*/
    $(".handler").mousedown(function(){
    	$(".window").removeClass("front");
    	$(this).parent().addClass("front");
    });

	/*------J6eproovi moodul------*/
	$("#bt_data_tool").click(function(){
		$(this).toggleClass("selected");
		if($("#map").css( 'cursor')=='crosshair')$("#map").css( 'cursor', 'default' );
		else $("#map").css( 'cursor', 'crosshair' );
	});

	$("#bt_submit").click(function(){
		var resturl = "rest/riverdd/calculate/inflow="+$("#window-riverdd input:checked").val()+
					"/mi="+$("#m_index").val()+
					"/width="+$("#width").val()+
					"/depth="+$("#depth").val();
		$.ajax({
			type: "GET",
			url: resturl,
			contentType:"application/json; charset=utf-8",
			dataType:"json",
			success: function(result) {
				$("#riverdd-result").text(result.distance + " m")
			}
		});
	});

	/*Wennerblomi moodul*/

    /*Keila näidisandmete laadimine wennerblomi sisestustabelisse*/

    res_counter=0; // tulemuste loendur
    /*arvuta nupp*/
    $("#bt_wb_calc").click(function(){

        resturl =  'rest/wennerblom/calc/'+$.trim($("#B2 ").val())+
                                        '&'+$.trim($("#B3 ").val())+
                                        '&'+$.trim($("#B4 ").val())+
                                        '&'+$.trim($("#B5 ").val())+
                                        '&'+$.trim($("#B7 ").val())+
                                        '&'+$.trim($("#B8 ").val())+
                                        '&'+$.trim($("#B9 ").val())+
                                        '&'+$.trim($("#B10").val())+
                                        '&'+$.trim($("#B11").val())+
                                        '&'+$.trim($("#B12").val())+
                                        '&'+$.trim($("#B13").val())+
                                        '&'+$.trim($("#B14").val())+
                                        '&'+$.trim($("#B15").val())+
                                        '&'+$.trim($("#B17").val())+
                                        '&'+$.trim($("#B18").val())+
                                        '&'+$.trim($("#B34").val())+
                                        '&'+$.trim($("#B35").val())+
                                        '&'+$.trim($("#B36").val())+
                                        '&'+$.trim($("#B37").val())+
                                        '&'+$.trim($("#B38").val())+
                                        '&'+$.trim($("#B39").val())+
                                        '&'+$.trim($("#B40").val())+
                                        '&'+$.trim($("#B41").val())+
                                        '&'+$.trim($("#B42").val())+
                                        '&'+$.trim($("#B43").val())+
                                        '&'+$.trim($("#B44").val())+
                                        '&'+$.trim($("#B47").val())+
                                        '&'+$.trim($("#B48").val())+
                                        '&'+$.trim($("#B49").val())+
                                        '&'+$.trim($("#B50").val())+
                                        '&'+$.trim($("#B51").val())+
                                        '&'+$.trim($("#B52").val())+
                                        '&'+$.trim($("#B53").val())+
                                        '&'+$.trim($("#B54").val())+
                                        '&'+$.trim($("#B55").val())+
                                        '&'+$.trim($("#B56").val())+
                                        '&'+$.trim($("#B57").val())+
                                        '&'+$.trim($("#B58").val())+
                                        '&'+$.trim($("#B59").val())+
                                        '&'+$.trim($("#B60").val())+
                                        '&'+$.trim($("#B61").val())+
                                        '&'+$.trim($("#B62").val())+
                                        '&'+$.trim($("#B63").val())+
                                        '&'+$.trim($("#B64").val())+
                                        '&'+$.trim($("#B65").val())+
                                        '&'+$.trim($("#B66").val())+
                                        '&'+$.trim($("#B68").val())+
                                        '&'+$.trim($("#B69").val())+
                                        '&'+$.trim($("#B70").val())+
                                        '&'+$.trim($("#B71").val())+
                                        '&'+$.trim($("#B72").val());
        $.ajax({
            type: "GET",
            url: resturl,
            contentType:"application/json; charset=utf-8",
            dataType:"json",
            success: function(result) {

                res_counter++;
                var title = "Tulemus "+res_counter;
                var id = "window-wb-results-"+res_counter;

                /*javascriptiga tulemuste akna kirjutamine htmli... Ilusam lahendus oleks tore.*/
                //<editor-fold desc="create_window">
                $("#desktop").append("" +
                    "<div id='"+id+"' class='window wb-results'>\
                <div class='handler'>"+title+"<div class='bt_close'></div></div>\
                <div class='window-wrapper'>\
                <ul>\
                    <li><a href='#tabs-1'>Tabel 1</a></li>\
                    <li><a href='#tabs-2'>Tabel 2</a></li>\
                    <li><a href='#tabs-3'>Graafik P</a></li>\
                    <li><a href='#tabs-4'>Graafik N</a></li>\
                </ul>\
                <div id='tabs-1'><div class='wb-table'></div></div>\
                <div id='tabs-2'><div class='wb-table'></div></div>\
                <div id='tabs-3'><div class='graph'></div></div>\
                <div id='tabs-4'><div class='graph'></div></div>\
                </div>\
			</div>\
			");
                //</editor-fold>
                /*jquery tabs*/
                $( "#"+id+" .window-wrapper" ).tabs();

                /*korduv kood... akende funktsionaalsuse laiendamine allesloodud aknale.
                 Kuigi klassinimi on paigas, ei tea javascript uutest objektidest midagi.*/
                $( "#"+id ).draggable({ snap: true, handle: ".handler", containment: "#desktop", scroll: false});

                /*aktiivse akna esiletoomine.*/
                $(".handler").mousedown(function(){
                    $(".window").removeClass("front");
                    $(this).parent().addClass("front");
                });

                /*Sulgemise nupp*/
                $(".bt_close").click(function(){
                    $(this).parent().parent().remove();
                });

                $( "#"+id+" #tabs-1 .wb-table").html("<table>" +
                    "<tr><td>&nbsp;</td><td colspan='2'>Lämmastik</td><td colspan='2'>Fosfor</td></tr>" +
                    "<tr><td>&nbsp;</td><td>t/a</td><td>%</td><td>kg/a</td><td>%</td></tr>" +
                    "<tr><td>Ärakanne põllumaalt</td><td>"+result.N9+"</td>" +
                        "<td>"+result.N9p+"</td><td>"+result.P9+"</td><td>"+result.P9p+"</td></tr>"+
                    "<tr><td>Ärakanne metsadest</td><td>"+result.N10+"</td><td>"+result.N10p+"</td>" +
                        "<td>"+result.P10+"</td><td>"+result.P10p+"</td></tr>"+
                    "<tr><td>Metsamajandus</td><td></td><td></td><td></td><td></td></tr>"+
                    "<tr><td>Ärakanne muudelt maadelt</td><td></td><td></td><td></td><td></td></tr>"+
                    "<tr><td>Sadenemine järvede pinnale</td><td></td><td></td><td></td><td></td></tr>"+
                    "<tr><td>RP (s.h. otsevool ja sademevesi)</td><td></td><td></td><td></td><td></td></tr>"+
                    "<tr><td>Omapuhastid</td><td></td><td></td><td></td><td></td></tr>"+
                    "<tr><td>Lüpsikojad</td><td></td><td></td><td></td><td></td></tr>"+
                    "<tr><td>Sõnnikuhoidlad</td><td></td><td></td><td></td><td></td></tr>"+
                    "<tr><td>Kalakasvatus</td><td></td><td></td><td></td><td></td></tr>"+
                    "<tr><td>Tööstuse otseheide suublasse</td><td></td><td></td><td></td><td></td></tr>"+
                    "<tr><td>Kokku</td><td></td><td></td><td></td><td></td></tr>"+
                    "</table>");

                //l2mmastiku graafik
                $("#"+id+" #tabs-3 .graph").each(function(){
                    new Highcharts.Chart({
                        chart: {
                            renderTo: this,
                            type: 'bar'
                        },
                        title: {
                            text: 'Lämmastiku ärakanne'
                        },
                        subtitle: {
                            text: 'Nitrogen runoff'
                        },
                        xAxis: {
                            categories: ['Fallout from the air onto the surface of lakes',
                                'Leakage from forests',
                                'Leakage from agricultural land',
                                'Leakage from wetlands',
                                'Milking parlors and manure storage',
                                'Septic tanks',
                                'Wastewater treatment',
                                'Runoff and rain',
                                'Industrial waste water',
                                'Fish farming'],
                            title: {
                                text: "Nitrogen"
                            }
                        },
                        yAxis: {
                            min: 0,
                            title: {
                                text: 'tons per year',
                                align: 'high'
                            },
                            labels: {
                                overflow: 'justify'
                            }
                        },
                        tooltip: {
                            formatter: function () {
                                return '' +
                                    this.series.name + ': ' + this.y + ' tons';
                            }
                        },
                        plotOptions: {
                            bar: {
                                dataLabels: {
                                    enabled: true
                                }
                            }
                        },
    //                    legend: {
    //                        layout: 'vertical',
    //                        align: 'right',
    //                        verticalAlign: 'top',
    //                        x: -100,
    //                        y: 100,
    //                        floating: true,
    //                        borderWidth: 1,
    //                        backgroundColor: '#FFFFFF',
    //                        shadow: true
    //                    },
                        credits: {
                            enabled: false
                        },
                        series: [
                            {
                                name: 'Natural',
                                data: [107, 31, 635, 203, 2, 1111]
                            },
                            {
                                name: 'Leakage',
                                data: [133, 156, 947, 408, 6, 111]
                            },
                            {
                                name: 'Air pollution',
                                data: [973, 914, 4054, 732, 34, 2321]
                            }
                        ]
                    });

                });

                //Fosfori graafik
                $("#"+id+" #tabs-4 .graph").each(function(){
                    new Highcharts.Chart({
                        chart: {
                            renderTo: this,
                            type: 'bar'
                        },
                        title: {
                            text: 'Fosfori ärakanne'
                        },
                        subtitle: {
                            text: 'Phosphorus runoff'
                        },
                        xAxis: {
                            categories: ['Fallout from the air onto the surface of lakes',
                                'Leakage from forests',
                                'Leakage from agricultural land',
                                'Leakage from wetlands',
                                'Milking parlors and manure storage',
                                'Septic tanks',
                                'Wastewater treatment',
                                'Runoff and rain',
                                'Industrial waste water',
                                'Fish farming'],
                            title: {
                                text: "Phosphorus"
                            }
                        },
                        yAxis: {
                            min: 0,
                            title: {
                                text: 'tons per year',
                                align: 'high'
                            },
                            labels: {
                                overflow: 'justify'
                            }
                        },
                        tooltip: {
                            formatter: function () {
                                return '' +
                                    this.series.name + ': ' + this.y + ' tons';
                            }
                        },
                        plotOptions: {
                            bar: {
                                dataLabels: {
                                    enabled: true
                                }
                            }
                        },
    //                    legend: {
    //                        layout: 'vertical',
    //                        align: 'right',
    //                        verticalAlign: 'top',
    //                        x: -100,
    //                        y: 100,
    //                        floating: true,
    //                        borderWidth: 1,
    //                        backgroundColor: '#FFFFFF',
    //                        shadow: true
    //                    },
                        credits: {
                            enabled: false
                        },
                        series: [
                            {
                                name: 'Natural',
                                data: [107, 31, 635, 203, 2, 1111]
                            },
                            {
                                name: 'Leakage',
                                data: [133, 156, 947, 408, 6, 111]
                            },
                            {
                                name: 'Air pollution',
                                data: [973, 914, 4054, 732, 34, 2321]
                            }
                        ]
                    });

                });


            },
            error: function() {
                alert("ERROR!");
            }
        });
	});


	/*J6gede hierarhia puu*/
	$("#tree").dynatree({
		onActivate: function(node) {

            if (node.data.title == "Keila_1"){
                getSample("keila1");
			}
		},
		children: [
			{title: "Näidisandmed", isFolder: true, key: "examples",
				children: [
					{title: "Keila_1"},
					{title: "Keila_2"},
					{title: "Keila_3"}
				]
			}
		]
	});

});

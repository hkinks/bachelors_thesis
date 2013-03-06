/*design elements, windows, buttons etc*/
$(function(){

	/*alguses peidetavad aknad*/
	$("#window-riverdd").hide();
//	$("#window-map").hide();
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
	var res_counter=0; // tulemuste loendur
	$("#bt_wb_calc").click(function(){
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
                <div id='tabs-1'></div>\
                <div id='tabs-2'></div>\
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

        //TODO: reaalsed andmed sisestada
		$.plot($( "#"+id+" #tabs-3 .graph" ), [
			   {
			       color: "#919733",
				   data: [[0, 3+res_counter*2], [1, 8+res_counter*4], [2, 66+res_counter*0.2], [4, 13], [6, 1+res_counter], [7, 22]],
				   bars: { show: true }
			   }

		]);

		$.plot($( "#"+id+" #tabs-4 .graph" ), [
			   {
			   	color: "#104E8B",
				   data: [[0, 1+res_counter*3], [1, 2*res_counter], [2, 12*res_counter*0.2], [4, 1], [6, 1+res_counter], [7, 22]],
				   bars: { show: true }
			   }
		]);
	});

	/*J6gede hierarhia puu*/
	$("#tree").dynatree({
		onActivate: function(node) {
            /*Keila näidisandmete laadimine wennerblomi sisestustabelisse*/
            function getSample(sample) {
                $.ajax({
                    type: "GET",
                    url: "rest/wennerblom/" + sample,
                    dataType: "json",
                    success: function(result){

                    }
                });
            }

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

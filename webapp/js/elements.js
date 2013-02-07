/*design elements and panels*/
$(function(){
	/*map info draggable panel*/
	$( "#info-form" ).draggable({ handle: ".handler", containment: "#map", scroll: false});

	/*Pressed down style*/
	$(".button").click(function(){
		if($(this).hasClass("pressed_down")){
			$(this).removeClass("pressed_down");
		} else {
			$(".button").removeClass("pressed_down");
			$(this).addClass("pressed_down");
		}

	});

    /*project info panel animation*/
    $("#button_toggle_panel").toggle(function() {
        $("#panel").stop().animate({top:"100px",height:"200px", opacity:0.9}, 250);
        },
    function(){ //when the #tab is next clicked
        $("#panel").stop().animate({top:"-100px",height:0, opacity:0.0}, 250); //slide the #panel back to a width of 0
    });

    /*treeview*/
    $("#red").treeview({
        animated: "fast",
        collapsed: true,
        unique: false,
        persist: "cookie",
        toggle: function() {
            window.console && console.log("%o was toggled", this);
        }
    });

});

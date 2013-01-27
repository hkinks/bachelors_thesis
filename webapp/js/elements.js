/*design elements and panels*/
$(document).ready(function(){

    /*info panel animation*/
    $(".button").toggle(function() {
        $('#panel').stop().animate({top:'100px',height:"200px", opacity:0.9}, 250);
        },
    function(){ //when the #tab is next clicked
        $('#panel').stop().animate({top:'-100px',height:0, opacity:0.0}, 250); //slide the #panel back to a width of 0
    });

    /*riverpanel*/
    $("#riverDifButton").toggle(function() {
        $('#riverDifPanel').stop().animate({right:'300px',width:"580px", opacity:0.9}, 250);
        },
    function(){ //when the #tab is next clicked
        $('#riverDifPanel').stop().animate({right:'-550px',width:0, opacity:0.0}, 250); //slide the #panel back to a width of 0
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

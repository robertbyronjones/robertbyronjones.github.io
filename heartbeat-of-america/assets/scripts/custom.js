jQuery('.primary-nav__content .primary-nav__right .mobilemenu').on('click', function(event) {
	event.preventDefault();
	jQuery(this).toggleClass('active');
	jQuery('.primary-nav__content .primary-nav__right .menubar').slideToggle();
});
jQuery(window).on('load', function(e) {
    setTimeout(function () {
		 //alert('ter');
		jQuery('.banner-box .text p.initial').hide();
		jQuery('.banner-box .text p.after').show();
		jQuery('.banner-box .introcontent').hide();
		jQuery('.banner-box .mapimg').show();
		jQuery('.banner-box').addClass('step2');
		jQuery('.banner-box .btnbg1').hide();
		jQuery('.banner-box .btnbg2').show();
		jQuery('.intro-box').addClass('showonmobile');
	 }, 20000);
});

/*jQuery(window).scroll(function() {    
    var scroll = $(window).scrollTop();

    if (scroll >= 20) {
		
		jQuery('.banner-box .text p.initial').hide();
		jQuery('.banner-box .text p.after').show();
		jQuery('.banner-box .introcontent').hide();
		jQuery('.banner-box .mapimg').show();
		jQuery('.banner-box').addClass('step2');
		jQuery('.banner-box .btnbg1').hide();
		jQuery('.banner-box .btnbg2').show();
		jQuery('.intro-box').addClass('showonmobile');
        
    } else {
        jQuery('.banner-box .text p.initial').show();
		jQuery('.banner-box .text p.after').hide();
		jQuery('.banner-box .introcontent').show();
		jQuery('.banner-box .mapimg').hide();
		jQuery('.banner-box').removeClass('step2');
		jQuery('.banner-box .btnbg1').show();
		jQuery('.banner-box .btnbg2').hide();
		jQuery('.intro-box').removeClass('showonmobile');
		jQuery('.banner-box a.readmore1').removeClass('hideite');
    }
});*/

jQuery('.banner-box a.readmore1').on('click', function(event) {
	event.preventDefault();
	jQuery(this).addClass('hideite');
	jQuery('.banner-box .text p.initial').hide();
	jQuery('.banner-box .text p.after').show();
	jQuery('.banner-box .introcontent').hide();
	jQuery('.banner-box .mapimg').show();
	jQuery('.banner-box').addClass('step2');
	jQuery('.banner-box .btnbg2').show();
	jQuery('.intro-box').addClass('showonmobile');
});

jQuery('.banner-box a.readmore2').on('click', function(event) {
	event.preventDefault();
	//jQuery(this).addClass('hideite');
	jQuery('.intro-box').show();
	jQuery('html').removeClass('bodylocked');
	jQuery('html, body').animate({
        scrollTop: jQuery(".intro-box").offset().top
    }, 1000);
});
jQuery('.intro-box a.backtoexperience').on('click', function(event) {
	event.preventDefault();
	jQuery('html, body').animate({
        scrollTop: jQuery(".banner-box").offset().top
    }, 1000);
	jQuery('.banner-box a.readmore2').removeClass('hideite');
	setTimeout(function () {
		jQuery('.intro-box').hide();
	 }, 1500);
});

jQuery('.banner-box .popupbox a.pop_up').click(function(e) {
	e.preventDefault();
	var curr_el1=jQuery(this).attr('href');
	var curr_el=jQuery(this).attr('data-title');
	
	jQuery(curr_el1).addClass('active');
	jQuery(curr_el1).find('video').show(); 
	setTimeout(function(){ 
		jQuery(curr_el1).find('video').trigger('play'); 
	}, 500);

});

jQuery('.banner-box .mapimg a.popupbtn, .banner-box .mobilelinks li a').click(function(e) {
    e.preventDefault();
	var linkhref = jQuery(this).attr('href');
	var offs = location.protocol + '//' + location.host + location.pathname;
	jQuery('.banner-box .popupbox'+linkhref).fadeIn();
	window.history.pushState('page2', 'Title', offs+linkhref);
	//jQuery('.nasdaq-foot .footer .disclaimer').hide();
});

jQuery(document).ready(function(e) {
    var locationurl =  window.location.href.split('#')[1];
	//alert(locationurl);
	if(locationurl) { 
		jQuery('.banner-box .popupbox#'+locationurl).fadeIn();
	}
});

jQuery('.banner-box .popupbox a.closebtn').click(function(e) {
    e.preventDefault();
	jQuery('.banner-box .popupbox').hide();
	//jQuery('.nasdaq-foot .footer .disclaimer').fadeIn();
});

jQuery('.intro-box a.backtotop').on('click', function(event) {
	event.preventDefault();
	jQuery('html, body').animate({
        scrollTop: jQuery(".nasdaq-head").offset().top
    }, 1000);
});

jQuery('.banner-box .popupbox .intro').each(function(index, element) {
    var htmlbg = jQuery(this).clone();
	var thisvalue = jQuery(this).next().find('figure');
	jQuery(htmlbg).insertAfter(thisvalue);
});

if(jQuery(window).width() > 1023) { 

var mousewheelCounter = 0;
jQuery('body').on('mousewheel', 'div', function () {
  mousewheelCounter++;
  //alert(mousewheelCounter);
	if(mousewheelCounter > 20) {
		jQuery('.banner-box .text p.initial').hide();
		jQuery('.banner-box .text p.after').show();
		jQuery('.banner-box .introcontent').hide();
		jQuery('.banner-box .mapimg').show();
		jQuery('.banner-box').addClass('step2');
		jQuery('.banner-box .btnbg1').hide();
		jQuery('.banner-box .btnbg2').show();
		jQuery('.intro-box').addClass('showonmobile');		
	}
	if(mousewheelCounter > 22) {
		jQuery('html').removeClass('bodylocked');		
	}
	if(mousewheelCounter > 24) {
		//jQuery('.banner-box a.readmore2').addClass('hideite');
		jQuery('.intro-box').show();
	}
});

} else { 
	
	var mousewheelCounter = 0;
	document.addEventListener('touchmove', function(e) {
		//e.preventDefault();
		mousewheelCounter++;
		//alert(mousewheelCounter);
		if(mousewheelCounter > 15) {
			jQuery('.banner-box .text p.initial').hide();
			jQuery('.banner-box .text p.after').show();
			jQuery('.banner-box .introcontent').hide();
			jQuery('.banner-box .mapimg').show();
			jQuery('.banner-box').addClass('step2');
			jQuery('.banner-box .btnbg1').hide();
			jQuery('.banner-box .btnbg2').show();
			jQuery('.intro-box').addClass('showonmobile');		
		}
		if(mousewheelCounter > 20) {
			jQuery('html').removeClass('bodylocked');		
		}
		if(mousewheelCounter > 25) {
			//jQuery('.banner-box a.readmore2').addClass('hideite');
			jQuery('.intro-box').show();
		}
		//alert(mousewheelCounter);
		
	}, false);

}
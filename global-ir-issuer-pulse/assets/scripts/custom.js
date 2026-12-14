jQuery(function(){
	jQuery('.primary-nav__content .primary-nav__right .mobilemenu').on('click', function(event) {
		event.preventDefault();
		jQuery(this).toggleClass('active');
		jQuery('.primary-nav__content .primary-nav__right .menubar').slideToggle();
	});
	
	jQuery('a.menuToggle').on('click', function(event) {
		event.preventDefault();
		jQuery(this).toggleClass('is-active');
		jQuery('.banner-bar .menu-panel').toggleClass('is-active');
	});
	
	jQuery('.banner-bar .menu-panel ul li a').click(function(e) {
        e.preventDefault();
		jQuery('html, body').animate({scrollTop: jQuery(this.hash).offset().top},700);
		jQuery('a.menuToggle').removeClass('is-active');
		jQuery('.banner-bar .menu-panel').removeClass('is-active');
    });
	
	jQuery('.banner-bar .more').click(function(e) {
        e.preventDefault();
		jQuery('html, body').animate({scrollTop: jQuery(this.hash).offset().top},700);
    });
	
	jQuery('.text-slider-vertical').slick({
		infinite: true,
		arrows: false,
		dots: false,	
		autoplaySpeed: 1000,
		vertical: true,
		autoplay: true,
		adaptiveHeight: true,
		instructionsText: 'Changing the current slide of this carousel will change the current slide of the preceding main image carousel.',
  		regionLabel: 'Text Carousel'
	});
	
	jQuery('.our-quote-bar .quote-qrap .inner .top-inner .topFade').click(function(e) {
        e.preventDefault();
		jQuery('.our-quote-bar .quote-qrap .inner .top-inner .topFade').fadeIn();
		jQuery('.our-quote-bar .quote-qrap .inner .top-inner .sliderDown').slideUp();
		jQuery(this).fadeOut();
		jQuery(this).next('.sliderDown').slideDown();
    });
	
	
	/* ####Chart JS Start ####*/	
	
	var oilCanvaspieChart,
		circchart1initfn,
		circchart2initfn,
		circchart3initfn,
		circchart4initfn,
		circchart5initfn,
		circchart6initfn,
		circchart7initfn,
		circchart8initfn,
		circchart9initfn,
		circchart10initfn,
		circchart11initfn;
		
	Chart.defaults.global.defaultFontFamily = "Inter";
	Chart.defaults.global.defaultFontSize = 20;
	Chart.defaults.global.defaultFontWeight = 300;
	Chart.defaults.global.tooltips = false;
	
	var chartType = 'doughnut'
	
	var ChartFntSize;
	if(jQuery(window).width() > 1023){
		ChartFntSize = 20;
	}else {
		ChartFntSize = 18;
	}
	
	/* ####Chart 1####*/
	var oilCanvas = document.getElementById("oilChart");
	var oilData = {
		labels: [
			"2%",
			"13%",
			"29%",
			"32%",
			"24%"
		],
		datasets: [
			{
				data: [2, 13, 29, 32, 24],
				backgroundColor: [
					"#58c06f",
					"#4191b7",
					"#74b6cf",
					"#1d46aa",
					"#577bb9"
				],
				borderWidth: [0, 0, 0, 0, 0]
			}]
	};	
	
	function oilCanvaspieChartinit() {	
		oilCanvaspieChart = new Chart(oilCanvas, {
		  type: chartType,
		  data: oilData,
		  options: {
			responsive: true,
			cutoutPercentage: 82,
			legend: {
				display: false
			},
			pieceLabel: {
				render: 'label',
				fontColor: [
					"#58c06f",
					"#4191b7",
					"#74b6cf",
					"#1d46aa",
					"#577bb9"
				],
				position: 'outside',
				overlap: true,
				fontSize: ChartFntSize,
				outsidePadding: 0,
				textMargin: 0,
				overlap: true,
				segment: true,
			  }
		}
		});
	}
	
	/* ####Chart 2####*/
	var circchart1 = document.getElementById("cir-chart1");	
	var circle1Data = {
		labels: [
			"66%",
			"34%"
		],
		datasets: [
			{
				data: [66, 34],
				backgroundColor: [
					"#4191b7",
					"#bbdaed"
				],
				borderWidth: [0, 0]
			}]
	};
	
	
	
	function circchart1init() {	
	
		circchart1initfn = new Chart(circchart1, {
		  type: 'doughnut',
		  data: circle1Data,
		  options: {
				responsive: true,
				cutoutPercentage: 82,
				legend: {
					display: false
				},
				hover: {mode: null},
			}
		});
	
	}
	
	/* ####Chart 3####*/
	var circchart2 = document.getElementById("cir-chart2");	
	var circle2Data = {
		labels: [
			"22%",
			"78%"
		],
		datasets: [
			{
				data: [22, 78],
				backgroundColor: [
					"#1d46aa",
					"#b2c7ea"
				],
				borderWidth: [0, 0]
			}]
	};
	
	function circchart2init() {	
		circchart2initfn = new Chart(circchart2, {
		  type: 'doughnut',
		  data: circle2Data,
		  options: {
				responsive: true,
				cutoutPercentage: 82,
				legend: {
					display: false
				},
				hover: {mode: null},
			}
		});
	}
	
	/* ####Chart 4####*/
	var circchart3 = document.getElementById("cir-chart3");	
	var circle3Data = {
		labels: [
			"12%",
			"88%"
		],
		datasets: [
			{
				data: [12, 88],
				backgroundColor: [
					"#58c16f",
					"#b9ddd3"
				],
				borderWidth: [0, 0]
			}]
	};
	
	function circchart3init() {	
		circchart3initfn = new Chart(circchart3, {
		  type: 'doughnut',
		  data: circle3Data,
		  options: {
				responsive: true,
				cutoutPercentage: 82,
				legend: {
					display: false
				},
				hover: {mode: null},
			}
		});
	}
	
	/* ####Chart 5####*/
	var circlechart5 = document.getElementById("circlechart5");
	
	var chart5Data = {
		labels: [
			"42%",
			"29%",
			"23%",
			"6%"
		],
		datasets: [
			{
				data: [42, 29, 23, 6],
				backgroundColor: [
					"#4190b9",
					"#1F45AC",
					"#7952E5",
					"#02B55E"
				],
				borderWidth: [0, 0, 0, 0]
			}]
	};
	
	function circchart4init() {
		circchart4initfn = new Chart(circlechart5, {
		  type: 'doughnut',
		  data: chart5Data,
		  options: {
				responsive: true,
				cutoutPercentage: 84,
				legend: {
					display: false
				},
				pieceLabel: {
					render: 'label',
					fontColor: [
						"#4190b9",
						"#1F45AC",
						"#7952E5",
						"#02B55E"
					],
					position: 'outside',
					fontSize: ChartFntSize,
					outsidePadding: 0,
					textMargin: 0,
					overlap: true,
					segment: true,
				  },
				  hover: {mode: null},
			}
		});
	}
	
	/* ####Chart 6####*/
	var circlechart6 = document.getElementById("circlechart6");
	
	var chart6Data = {
		labels: [
			"43%",
			"27%",
			"26%",
			"4%"
		],
		datasets: [
			{
				data: [43, 27, 26, 4],
				backgroundColor: [
					"#3d89b1",
					"#1e45ac",
					"#7952e5",
					"#02ac5b"
				],
				borderWidth: [0, 0, 0, 0]
			}]
	};
	
	function circchart5init() {
		circchart5initfn = new Chart(circlechart6, {
		  type: 'doughnut',
		  data: chart6Data,
		  options: {
				responsive: true,
				cutoutPercentage: 84,
				legend: {
					display: false
				},
				pieceLabel: {
					render: 'label',
					fontColor: [
						"#3d89b1",
						"#1e45ac",
						"#7952e5",
						"#02ac5b"
					],
					position: 'outside',
					fontSize: ChartFntSize,
					outsidePadding: 0,
					textMargin: 0,					
					overlap: true,
					segment: true
				  },
				  hover: {mode: null},
			}
		});
	}
	
	/* ####Chart 7####*/
	var circlechart7 = document.getElementById("circlechart7");
	
	var chart7Data = {
		labels: [
			"38%",
			"33%",
			"19%",
			"10%"
		],
		datasets: [
			{
				data: [38, 33, 19, 10],
				backgroundColor: [
					"#3d89b1",
					"#1e45ac",
					"#7952e5",
					"#02ac5b"
				],
				borderWidth: [0, 0, 0, 0]
			}]
	};
	
	function circchart6init() {
		circchart6initfn = new Chart(circlechart7, {
		  type: 'doughnut',
		  data: chart7Data,
		  options: {
				responsive: true,
				cutoutPercentage: 84,
				legend: {
					display: false
				},
				pieceLabel: {
					render: 'label',
					fontColor: [
						"#3d89b1",
						"#1e45ac",
						"#7952e5",
						"#02ac5b"
					],
					position: 'outside',
					fontSize: ChartFntSize,
					outsidePadding: 0,
					textMargin: 0,
					overlap: true,					
					segment: true
				  },
				  hover: {mode: null},
			}
		});
	}
	
	/* ####Chart 8####*/
	var circlechart8 = document.getElementById("circlechart8");
	
	var chart8Data = {
		labels: [
			"45%",
			"32%",
			"13%",
			"10%"
		],
		datasets: [
			{
				data: [45, 32, 13, 10],
				backgroundColor: [
					"#3d89b1",
					"#1e45ac",
					"#7952e5",
					"#02ac5b"
				],
				borderWidth: [0, 0, 0, 0]
			}]
	};
	
	function circchart7init() {
		circchart7initfn = new Chart(circlechart8, {
		  type: 'doughnut',
		  data: chart8Data,
		  options: {
				responsive: true,
				cutoutPercentage: 84,
				legend: {
					display: false
				},
				pieceLabel: {
					render: 'label',
					fontColor: [
						"#3d89b1",
						"#1e45ac",
						"#7952e5",
						"#02ac5b"
					],
					position: 'outside',
					fontSize: ChartFntSize,
					outsidePadding: 0,
					textMargin: 0,
					overlap: true,
					segment: true
				  },
				  hover: {mode: null},
			}
		});
	}
	
	
	/* ####Chart 9####*/
	var circlechart9 = document.getElementById("circlechart9");
	
	var chart9Data = {
		labels: [
			"36%",
			"19%",
			"12%",
			"11%",
			"7%",
			"6%",
			"3%",
			"3%",
			"2%",
			"1%"
		],
		datasets: [
			{
				data: [36, 19, 12, 11, 7, 6, 3, 3, 2, 1],
				backgroundColor: [
					"#4090B8",
					"#7952E5",
					"#1E45AC",
					"#4983F7",
					"#02B55E",
					"#00EB80",
					"#FDF47E",
					"#FFB46E",
					"#FF7880",
					"#9A7DF4"
				],
				borderColor: [
					"#4090B8",
					"#7952E5",
					"#1E45AC",
					"#4983F7",
					"#02B55E",
					"#00EB80",
					"#FDF47E",
					"#FFB46E",
					"#FF7880",
					"#9A7DF4"
				],
				borderWidth: 0,
				hoverBorderWidth: 5,
				borderAlign: 'center'
			}]
	};
	
	var pieChart = new Chart(circlechart9, {
	  type: 'doughnut',
	  data: chart9Data,
	  options: {
			responsive: true,
			cutoutPercentage: 83,
			showTooltips: false,
			pieceLabel: false,
			rotation: 1 * Math.PI,
            circumference: 1 * Math.PI,
            legend: {
                display: false
            },
			onClick: (e, activeEls) => {
				if(activeEls[0]._index == null){
				}else {
					jQuery('.our-respondent-bar .halfChart .clock').removeClass('cl0 cl1 cl2 cl3 cl4 cl5 cl6 cl7 cl8 cl9');
					jQuery('.our-respondent-bar .halfChart .circleChartText').hide();
					jQuery('.our-respondent-bar .halfChart .circleChartText[data-id="circleChart'+activeEls[0]._index+'"]').fadeIn();
					jQuery('.our-respondent-bar .halfChart .clock').addClass('cl'+activeEls[0]._index);
				}
				
				//link to url with:[chartIds]
			  }
		}
	});
	
	/* ####Chart 10####*/
	var circchart10 = document.getElementById("cir-chart10");	
	var circle10Data = {
		labels: [
			"42%",
			"52%"
		],
		datasets: [
			{
				data: [42, 52],
				backgroundColor: [
					"#4190b9",
					"#c9daee"
				],
				borderWidth: [0, 0]
			}]
	};
	
	
	
	function circchart8init() {	
	
		circchart8initfn = new Chart(circchart10, {
		  type: 'doughnut',
		  data: circle10Data,
		  options: {
				responsive: true,
				cutoutPercentage: 85,
				legend: {
					display: false
				},
				hover: {mode: null},
			}
		});
	
	}
	
	/* ####Chart 11####*/
	var circchart11 = document.getElementById("cir-chart11");	
	var circle11Data = {
		labels: [
			"29%",
			"71%"
		],
		datasets: [
			{
				data: [29, 71],
				backgroundColor: [
					"#1f44ac",
					"#c1c7eb"
				],
				borderWidth: [0, 0]
			}]
	};
	
	
	
	function circchart9init() {	
	
		circchart9initfn = new Chart(circchart11, {
		  type: 'doughnut',
		  data: circle11Data,
		  options: {
				responsive: true,
				cutoutPercentage: 85,
				legend: {
					display: false
				},
				hover: {mode: null},
			}
		});
	
	}
	
	/* ####Chart 12####*/
	var circchart12 = document.getElementById("cir-chart12");	
	var circle12Data = {
		labels: [
			"23%",
			"77%"
		],
		datasets: [
			{
				data: [23, 77],
				backgroundColor: [
					"#7951e5",
					"#d6caf8"
				],
				borderWidth: [0, 0]
			}]
	};
	
	
	
	function circchart10init() {	
	
		circchart10initfn = new Chart(circchart12, {
		  type: 'doughnut',
		  data: circle12Data,
		  options: {
				responsive: true,
				cutoutPercentage: 85,
				legend: {
					display: false
				},
				hover: {mode: null},
			}
		});
	
	}
	
	/* ####Chart 13####*/
	var circchart13 = document.getElementById("cir-chart13");	
	var circle13Data = {
		labels: [
			"6%",
			"94%"
		],
		datasets: [
			{
				data: [6, 94],
				backgroundColor: [
					"#03b55f",
					"#b9e3d7"
				],
				borderWidth: [0, 0]
			}]
	};	
	
	function circchart11init() {	
	
		circchart11initfn = new Chart(circchart13, {
		  type: 'doughnut',
		  data: circle13Data,
		  options: {
				responsive: true,
				cutoutPercentage: 85,
				legend: {
					display: false
				},
				hover: {mode: null},
			}
		});
	
	}
	
	oilCanvaspieChartinit();
	circchart1init();
	circchart2init();
	circchart3init();	
	circchart4init();
	circchart5init();
	circchart6init();
	circchart7init();
	circchart8init();
	circchart9init();
	circchart10init();
	circchart11init();
	
	jQuery('.filter-bar ul li a').click(function(e) {
        e.preventDefault();
		
		var number = jQuery(this).parent('li').index();
		if(number == 0){
			number = number+1;
		}
		jQuery(this).parents('.wrapper').find('.filter-bar ul li').removeClass('is-active');
		jQuery(this).parent('li').addClass('is-active');
		jQuery(this).parents('.wrapper').find('.fadeContent').removeClass('is-show').hide();
		jQuery(this).parents('.wrapper').find('.animated').removeClass('go');
		jQuery(this).parents('.wrapper').find('.fadeContent:nth-of-type('+number+')').show(0, function(){
			jQuery(this).addClass('is-show');
			jQuery(this).find('.animated').addClass('go');	
		});
		
		if(jQuery(this).parents('.our-respondent-bar').find('.bottom-sticky').length == 1){
			if(jQuery(this).parents('.wrapper').find('.filter-bar ul li:not(.mb-full)').hasClass('is-active')){
				jQuery(this).parents('.our-respondent-bar').find('.bottom-sticky').addClass('is-show');
			}else{
				jQuery(this).parents('.our-respondent-bar').find('.bottom-sticky').removeClass('is-show');
			}
		}
		
		oilCanvaspieChart.destroy();		
		oilCanvaspieChartinit();
		
		circchart1initfn.destroy();		
		circchart1init();	
		
		circchart5initfn.destroy();		
		circchart5init();
		
		circchart2initfn.destroy();
		circchart3initfn.destroy();	
		circchart6initfn.destroy();
		circchart7initfn.destroy();	
		
		setTimeout(function(){	
			circchart2init();
			circchart6init();
		},1000);
		
		setTimeout(function(){	
			circchart3init();
			circchart7init();
		},1500);
		
		circchart4initfn.destroy();		
		circchart4init();
		
		circchart8initfn.destroy();		
		circchart8init();
		
		circchart9initfn.destroy();		
		circchart9init();
		
		circchart10initfn.destroy();		
		circchart10init();
		
		circchart11initfn.destroy();		
		circchart11init();
    });
	
	jQuery('.our-respondent-bar .fadeContent .iroverview .chart-content li').click(function(e) {
        var number = jQuery(this).index();
		if(number == 0){
			number = number+2;
		}else{			
			number = number+2;
		}
		
		jQuery(this).parents('.fadeContentInner').find('.chartFadeState').hide();
		
		if(jQuery(this).hasClass('is-inactive') || jQuery(this).hasClass('is-active')){
			jQuery(this).parents('.fadeContentInner').find('.chartFadeState:nth-of-type('+number+')').show();
		}else{
			jQuery(this).parents('.fadeContentInner').find('.chartFadeState:nth-of-type(1)').show();
		}
		
		circchart4initfn.destroy();		
		circchart4init();
		
		circchart8initfn.destroy();		
		circchart8init();
		
		circchart9initfn.destroy();		
		circchart9init();
		
		circchart10initfn.destroy();		
		circchart10init();
		
		circchart11initfn.destroy();		
		circchart11init();
    });
	
	jQuery(window).on('load', function(){
		jQuery('.our-respondent-bar .fadeContent:not(.is-show)').each(function(index, element) {
			jQuery(this).hide();
		});
	})
	
	jQuery(window).on('resize', function(){
		if(jQuery(window).width() > 767) {
			oilCanvaspieChart.destroy();		
			oilCanvaspieChartinit();
			
			circchart1initfn.destroy();		
			circchart1init();	
			
			circchart5initfn.destroy();		
			circchart5init();
			
			circchart2initfn.destroy();
			circchart3initfn.destroy();	
			circchart6initfn.destroy();
			circchart7initfn.destroy();	
			circchart2init();
			circchart6init();
			circchart3init();
			circchart7init();
			circchart4initfn.destroy();		
			circchart4init();
			
			circchart8initfn.destroy();		
			circchart8init();
			
			circchart9initfn.destroy();		
			circchart9init();
			
			circchart10initfn.destroy();		
			circchart10init();
			
			circchart11initfn.destroy();		
			circchart11init();
		}
	})
	
});

jQuery('a.downloadform2').on('click', function(event) {
	event.preventDefault();
	jQuery('.marketoform1').fadeIn();
	jQuery('html').addClass('formpop');
	jQuery('.marketoform1').html(`
	<div class="formmid"><div class="loader"></div>
	<button class="resource-center__overlay__close" aria-label="close">X</button>
	<div class="text">
    <h3>Contact the Nasdaq IR Intelligence Team.</h3>
  </div>
    <div class="rightform">
			<div id="1248" class="footer__form-container marketo-form" data-form-category="resource-center" data-nasdaq-asset="The Case for Cryptocurrency Market Surveillance" data-form-id="1248" data-form-name="IR|Web Form|Contact Us Global Form">     
					<form class='mktoForm' data-formid="1248" name="1248" id="1248" style='display:block;'></form>
				</div>
        
    </div>
	</div>
	`)
	// run initForm.js
	jQuery.ajax({
		url: "assets/scripts/initForms.js",
		dataType: "script",
		cache: true,
		success: function () {
			setTimeout(function() {
            	jQuery('.marketoform1').addClass('success');
			}, 2000);
        }
	});
	jQuery('.resource-center__overlay__close').on('click', function(event) {
		event.preventDefault();
		jQuery('.marketoform').fadeOut();
		jQuery('html').removeClass('formpop');
		jQuery('.marketoform').empty();
		jQuery('.marketoform').removeClass('success');
	});
});

jQuery('a.downloadform').on('click', function(event) {
	event.preventDefault();
	jQuery('.marketoform2').fadeIn();
	jQuery('html').addClass('formpop');
	// run initForm.js
	jQuery('.marketoform2').html(`
		<div class="formmid"><div class="loader"></div>
			<div class="text">
			<h3>Submit the form to explore insights and interact with report data.</h3>
		  </div>
			<div class="rightform">
				<div id="2584" class="footer__form-container marketo-form" data-form-category="resource-center" data-nasdaq-asset="Cryptocurrency Regulation Summary: 2022 Edition" data-form-id="2584" data-form-name="IR|Web Form|TL Content|DL|Global Form">       
            <form class="mktoForm" data-formid="2584" name="2584" id="2584" style="display:block;"></form>
        </div>
			</div>
		</div>
		`)
		// run initForm.js
		jQuery.ajax({
			url: "assets/scripts/initForms.js",
			dataType: "script",
			cache: true,
			success: function () {
				setTimeout(function() {
					jQuery('.marketoform2').addClass('success');
				}, 2000);
			}
		});
});

function getCookie(name) {
	const reRegExpChar = /[\\^$.*+?()[\]{}|]/g,
	reHasRegExpChar = RegExp(reRegExpChar.source);
	const k = (name && reHasRegExpChar.test(name))
	? name.replace(reRegExpChar, '\\$&')
	: name;
	const v = document.cookie.match(`(^|;) ?${k}=([^;]*)(;|$)`);
	return v ? v[2] : null;
}

if (!getCookie('gatedFormComplete')) {
	jQuery(window).on("load scroll touchmove", function() {
		if (!getCookie('gatedFormComplete')) {
			if (jQuery(document).scrollTop() >= (jQuery(".our-respondent-bar.Sec02").position().top - 600)) {
				if(!jQuery('a.downloadform').hasClass('click-added')){	
					jQuery('html').addClass('is-locked');
				}
				if(!(jQuery('.marketoform2').hasClass("success"))){
					jQuery('a.downloadform:not(.click-added)').trigger('click').addClass('click-added');
				}
			}else{
				jQuery(".our-respondent-bar.Sec02").removeClass('is-form-show');
				jQuery('a.downloadform').removeClass('click-added');
				jQuery('.marketoform2').removeClass('success').removeAttr("style");
			};
			
			if (jQuery(document).scrollTop() >= (jQuery(".our-respondent-bar.Sec03").position().top - 40)) {	
				jQuery('html, body').removeClass('is-locked');
				jQuery(".our-respondent-bar.Sec02").removeClass('is-form-show');
				
			}else{
				jQuery(".our-respondent-bar.Sec02").removeClass('is-form-show');
			};
		}
	});
}

setInterval(function(){
	if(jQuery('.marketoform2 .form__success-msg__title').length > 0){
		setTimeout(function(){
			jQuery('.marketoform2').fadeOut();
			jQuery('html').removeClass('formpop');
			jQuery('html, body').removeClass('is-locked');
			jQuery('.marketoform2').empty();
			jQuery('.marketoform2').removeClass('success');
		}, 3000);
	}
},3000)
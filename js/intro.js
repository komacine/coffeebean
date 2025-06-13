$(document).ready(function(){

    // 네비게이션
    $(".submenu, .submenu_wrap").hide();

    $(".gnb > li > a").mouseenter(function() {
        $(".submenu, .submenu_wrap").stop().slideDown(300);
        $('.logo_h img').removeClass('logoContent'); 
        $('.gnb li a, .header_right a, .header_right img').removeClass('white');
    });

    $('header').mouseleave(function(){
        $(".submenu, .submenu_wrap").stop().slideUp(300);
    })
    // 섹션1 화이트 컬러 설정
    const mainV = document.querySelector('.mainV');

    let observer = new IntersectionObserver((e) => {
        e.forEach((entry) => {
            if (entry.isIntersecting) {
                showWhiteHeader();
                $('header').on('mouseleave', function(){
                    hideSubmenu();
                    showWhiteHeader();
                })
                $('header').css({backgroundColor: 'transparent'});
            } else {
                hideWhiteHeader();
                $('header').off('mouseleave').on('mouseleave', function(){
                    hideSubmenuW();
                    hideWhiteHeader();
                })
               
            }
        });
    }, { threshold: 0.1 });

    observer.observe(mainV);

    // 함수 정의
    function hideSubmenu() {
        $(".submenu, .submenu_wrap").stop().slideUp(300);
        $("header").stop().css({ backgroundColor: 'transparent' });
    }
    function hideSubmenuW() {
        $(".submenu, .submenu_wrap").stop().slideUp(300);
        $("header").stop().css({backgroundColor: 'white'});
    }

    function showWhiteHeader() {
        $('.logo_h img').addClass('logoContent'); 
        $('.gnb li a, .header_right a, .header_right img').addClass('white');
    }

    function hideWhiteHeader() {
        $('.logo_h img').removeClass('logoContent'); 
        $('.gnb li a, .header_right a, .header_right img').removeClass('white');
        hideSubmenuW();
    }

    // 섹션1
    $('.container_box').mouseenter(function(){
        $(this).stop().animate({marginLeft: -100 + 'px'}, 800)
        .animate({marginLeft: 100 + 'px'}, 800);
    })
    $('.container_box').mouseleave(function(){
        $(this).stop().animate({marginLeft: 360 + 'px'}, 800);
    })


   //플로팅 버튼
   const topBtn = $('.go_top')
   topBtn.on('click',function(){
       $('html, body').stop().animate({scrollTop: 0}, 500);
   })

   function handleScroll(){
       if ($(window).scrollTop() > 100){
           topBtn.addClass('visible');
       } else {
           topBtn.removeClass('visible');
       }
   }
   $(window).on('scroll', handleScroll);

   // a href 리로드 방지
   $('a[href="#"]').on('click', function(e){
    e.preventDefault();
   });

})
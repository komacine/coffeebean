
$(document).ready(function(){
 
    // 네비게이션
    $(".submenu, .submenu_wrap").hide();     
    $(".gnb > li > a").mouseenter(function() {
        $(".submenu, .submenu_wrap").stop().slideDown(300);
    });

    $('header').on('mouseleave', hideSubmenu)
    function hideSubmenu() {
            $(".submenu, .submenu_wrap").stop().slideUp(300);
        }

    // 섹션1

    //탭 액티브
    $('.tab li').removeClass('active-tab');
    $('.tab li').last().addClass('active-tab');
    // 페이지네이션 액티브
    $(".page_btn").removeClass("active-btn");
    $(".page_btn").first().addClass("active-btn");

    // a href 리로드 방지
    $('a[href="#"]').on('click', function(e){
        e.preventDefault();
    })
});
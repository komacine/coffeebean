$(document).ready(function(){
    

    
// 네비게이션
$(".submenu, .submenu_wrap").hide();

$(".gnb > li > a").mouseenter(function() {
    $(".submenu, .submenu_wrap").stop().slideDown(300);
    $('.logo_h img').removeClass('logoContent'); 
    $('.gnb li a, .header_right a, .header_right img').removeClass('white');
});
// 섹션1 화이트 컬러 설정
const sec01 = document.querySelector('.sec01');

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

    observer.observe(sec01);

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

    // 페이지 리로드 방지 이벤트
    $(".gnb li a").on('click', function(event) {
        if ($(this).attr('href') === '#') {
            event.preventDefault(); // href가 #인 경우 기본 동작 방지
        }
    });


    //섹션3
        $(".txt_box p:nth-child(2)").addClass("on"); // 첫 번째 p 활성화
        $(".txt_box h2:nth-child(3)").addClass("on");

        $(".buyOnline").hover(
            function() {
                // 마우스가 올라가면 첫 번째 p를 비활성화하고 두 번째 p를 활성화
                $(".txt_box p:nth-child(2)").removeClass("on"); // 첫 번째 p 비활성화
                $(".txt_box h2:nth-child(3)").removeClass("on"); 
                $(".txt_box p:nth-child(4)").addClass("on"); // 두 번째 p 활성화
                $(".txt_box > a > h2").last().addClass("on");
            },
            function() {
                // 마우스가 나가면 첫 번째 p를 다시 활성화하고 두 번째 p를 비활성화
                $(".txt_box p:nth-child(2)").first().addClass("on"); // 첫 번째 p 활성화
                $(".txt_box h2:nth-child(3)").first().addClass("on");
                $(".txt_box p:nth-child(4)").removeClass("on"); // 두 번째 p 비활성화
                $(".txt_box > a > h2").last().removeClass("on");

            }
        );


    // 스크롤 이벤트
    //스크롤 액션 block - 스크롤 1회를 eventListener로 호출 
    //호출 시 현재 섹션의 페이지 판단 - 휠이 움직일때의 delta값을 
    //판단해서 아래로 내리는 스크롤인지 위로 올리는 스크롤인지 판단 
    //if section 1이나 section last일때는 스크롤 액션 중지(return ; ) 
    //else 1회 스크롤 시 브라우저 전체 높이로(height : 100%) 아래 혹은 위로 이동해서 섹션 이동
    
    const desktopScroll = window.matchMedia("(min-width: 1280px) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    window.addEventListener("wheel", function(e){
        if (desktopScroll.matches) e.preventDefault();
    },{passive : false});

    var mHtml = $("html");
    var page = 1;


    if (desktopScroll.matches && !location.hash) mHtml.animate({scrollTop : 0}, 10);

    $(window).on("wheel", function(e) {
        if (!desktopScroll.matches || mHtml.is(":animated")) return;
        if(e.originalEvent.deltaY > 0) {
            if(page == 5) return;
            page++;
        } else if(e.originalEvent.deltaY < 0) {
            if(page == 1) return;
            page--;
        }
        var posTop =(page-1) * $(window).height();
        mHtml.animate({scrollTop : posTop}, 700);
    })


    // 섹션3

    let sWidth = 220;
    let cnt = 0;
    const totalSlides = $('.item').length - 4;

    // 슬라이드 함수 호출
    mdSlide(); 

    function updateSWidth(){

        const width = 480;
        const height = 350;
        const color = '#877C78';
        
        $('.item').eq(cnt).css({
            width: width + 'px',
            height: height + 'px',
            backgroundColor: color,
            marginLeft: 40,
            marginTop: 50
        });
        return width;
    }

    function ogWidth(){
        const width = 180;
        const height = 150;
        const color = '#D9D4CF';
        
        $('.item').eq(cnt).css({
            width: width + 'px',
            height: height + 'px',
            backgroundColor: color,
            marginLeft: 40,
            marginTop: 250
        });
    }

    function mdSlide(){
        $(".item").removeClass("is-current").eq(cnt).addClass("is-current");
        $('.item_txt p').not(':eq(' + cnt + ')').hide();
        $('.item_txt p').eq(cnt).show();
        
        $('.item_slide').animate({marginLeft: (cnt * -sWidth) + 'px'}, 500, function(){
        });

        $('.item').not(':eq(' + cnt + ')').css({
            width: '180px', // 기본 너비
            height: '120px', // 기본 높이
            backgroundColor: '#D9D4CF', // 기본 색상
            marginLeft: '40px', // 기본 왼쪽 여백
            marginTop: '280px' // 기본 위쪽 여백
        });
    
        // 현재 cnt에 해당하는 item 스타일 업데이트
        updateSWidth();
    }

    let arrowR = $('.sec03 .item_txt .arrow_r')
    let arrowL = $('.sec03 .item_txt .arrow_l')

    arrowR.on('click', function(){
        if (cnt < totalSlides){
            cnt++;
            mdSlide();
        } else if (cnt == totalSlides){
            $(this).off('click', function(){
                cnt = 0;
                mdSlide(); //아모르겠다
            })
            
        }
    })

    arrowL.on('click', function(){
        if (cnt > 0){
            cnt--;
            mdSlide();
        } 
        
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


    updateSWidth();


    // a href 리로드 방지
    $('a[href="#"]').on('click', function(e){
        e.preventDefault();
    })

});
$("nav>ul>li").mouseover(function(){
    $(".sub, .menubg").stop().slideDown();
})
$("nav>ul>li").mouseleave(function(){
    $(".sub, .menubg").stop().slideUp();
})
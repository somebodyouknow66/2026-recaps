<script>

let {color, backgroundImg, heading, bodyTxt, picture} = $props();


</script>
<div class="section w-screen h-100 text-white font-display p-10" style="background-color: {color}; background-image: {backgroundImg}">
    <span class="text-5xl">{heading}</span>
<p>{bodyTxt}</p>
<img src="{picture}" alt="">
</div>

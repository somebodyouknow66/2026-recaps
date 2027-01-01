<h1>Goodbye 2026</h1>

    <swiper-container
        effect="cards"
        grab-cursor="true"
        loop="true"
        navigation="true"
        cards-effect-per-slide-offset="8"
        cards-effect-per-slide-rotate="3"
        class="mx-auto block h-80 w-200"
    >
        {#each cards as card (card.id)}
        <swiper-slide style="background: {card.color}" class="flex items-center justify-center rounded-xl p-4 text-white">{card.title}</swiper-slide>
        {/each}
    </swiper-container>
<script>
    import {onMount} from 'svelte';

    onMount(async () => {
      const { register } = await import('swiper/element/bundle');
      register();
    });
    const cards = [
      {id: 1, title:"be something", note:"2025", color:"blue"},
      {id: 2, title:"be something more", note:"2025", color:"green"},
    ]

</script>

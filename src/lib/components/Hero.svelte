<svelte:head>
    <link href="https://fonts.googleapis.com/css2?family=Festive&family=Hachi+Maru+Pop&display=swap" rel="stylesheet">
</svelte:head>
<div class="bg-cream w-screen h-screen">

<h1 class="text-8xl font-heading text-center p-20 text-festive">Goodbye 2026</h1>
<div class="section">
    <swiper-container
        effect="cards"
        grab-cursor="true"
        loop="true"
        navigation="true"
        cards-effect-per-slide-offset="4"
        cards-effect-per-slide-rotate="2"
        class="mx-auto block h-60 w-200"
    >
        {#each cards as card (card.id)}
        <swiper-slide style="background: {card.color}; color:{card.txt}; border-color: {card.border}" class="flex items-center justify-between gap-6 rounded-xl px-8 shadow-lg font-display text-lg border">{card.title} <span class="text-sm absolute top-2.5 right-4">{card.note}</span></swiper-slide>
        {/each}

    </swiper-container>

    <p class="font-display text-center text-2xl p-20">A Recap</p>
</div>



</div>
<script>
    import {onMount} from 'svelte';

    onMount(async () => {
      const { register } = await import('swiper/element/bundle');
      register();
    });

    const cards = [
        {id: 1, title: "Created the class website on Notion", note: "1st Jan 2026 / Winter", color: "#3084c5", txt: "#caf6f7", border: "#CAF6F7"},
        {id: 2, title: "Slept this Ramazan", note: "Feb and March / Spring", color: "#ee6f68", txt: "#c6d7b9", border: "#F6B9AD"},
        {id: 3, title: "Turned 17", note: "March 11 / Spring", color: "#ee6f68", txt: "#c6d7b9", border: "#F6B9AD"},
        {id: 4, title: "My first hackathon ever (IBM BOB Hackathon)", note: "May 16 / Summer", color: "#e2f4c7", txt: "black", border: "#F9D62E"},
        {id: 5, title: "Got into Hack Club", note: "May 28 / Summer", color: "#e2f4c7", txt: "black", border: "#F9D62E"},
        {id: 6, title: "Started my portfolio website (first Hack Club project)", note: "June 5 / Summer", color: "#e2f4c7", txt: "black", border: "#F9D62E"},
        {id: 7, title: "Created a website in Windows 98", note: "July 13 / Summer", color: "#e2f4c7", txt: "black", border: "#F9D62E"},
        {id: 8, title: "Got into game dev and made Diaper Baby", note: "July 27 / Summer", color: "#e2f4c7", txt: "black", border: "#F9D62E"},
        {id: 9, title: "Got the coolest people I know into coding", note: "Summer", color: "#e2f4c7", txt: "black", border: "#F9D62E"},
        {id: 10, title: "Started and built Scriblinlife", note: "Aug 5 to Sep 18 / Autumn", color: "#f05133", txt: "#ffd200", border: "#f79762"},
        {id: 11, title: "Started watching The Mentalist, ehehe ;p", note: "September / Autumn", color: "#f05133", txt: "#ffd200", border: "#f79762"},
        {id: 12, title: "Got selected as PoC for Haven Mirpurkhas", note: "September / Autumn", color: "#f05133", txt: "#ffd200", border: "#f79762"},
        {id: 13, title: "Created Backyard Chase with Kartik (I was the artist, idea)", note: "Sep 24 to Sep 27 / Autumn", color: "#f05133", txt: "#ffd200", border: "#f79762"},
        {id: 14, title: "Ran the Haven Mirpurkhas Instagram, designed so many posts (top 10)", note: "Sep to Nov / Autumn", color: "#f05133", txt: "#ffd200", border: "#f79762"},
        {id: 15, title: "Ran workshops in colleges all by myself", note: "October / Autumn", color: "#f05133", txt: "#ffd200", border: "#f79762"},
        {id: 16, title: "Secured AJ College as my venue for Haven Mirpurkhas", note: "October / Autumn", color: "#f05133", txt: "#ffd200", border: "#f79762"},
        {id: 17, title: "Ran the first hackathon in Mirpurkhas", note: "Nov 14 and 15 / Winter", color: "#3084c5", txt: "#caf6f7", border: "#CAF6F7"},
        {id: 18, title: "Created Campfire with Sana (I was the programming lead)", note: "Dec 5 / Winter", color: "#3084c5", txt: "#caf6f7", border: "#CAF6F7"},
        {id: 19, title: "Created Pizza Junkie with Mohsin (first 3D game ever)", note: "Dec 13 / Winter", color: "#3084c5", txt: "#caf6f7", border: "#CAF6F7"},
        {id: 20, title: "Watched Doomsday", note: "Dec 18 / Winter", color: "#3084c5", txt: "#caf6f7", border: "#CAF6F7"},
        {id: 21, title: "Applied to Hack Club Fellows", note: "Dec 24 / Winter", color: "#3084c5", txt: "#caf6f7", border: "#CAF6F7"},
        {id: 22, title: "Started Svelte and web designing for this project", note: "Winter", color: "#3084c5", txt: "#caf6f7", border: "#CAF6F7"},
    ];
</script>

<style>
    swiper-container {
        --swiper-navigation-color: white;
        --swiper-navigation-size: 25px;
        align-items: center;
    }

    swiper-container::part(button-prev),
    swiper-container::part(button-next){
     background-color: #C7A5D5;
     border-radius: 50%;
     padding: 15px;
     margin-left: -30px;
     margin-right: -30px;
    }
</style>

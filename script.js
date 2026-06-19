function floatingHearts(){

    const heart=document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML="❤️";

    heart.style.left=Math.random()*100+"vw";

    heart.style.animationDuration=
    (4+Math.random()*4)+"s";

    document.body.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },8000);
}

setInterval(floatingHearts,300);

function confetti(){

    for(let i=0;i<150;i++){

        const conf=document.createElement("div");

        conf.style.position="fixed";
        conf.style.width="8px";
        conf.style.height="8px";

        conf.style.left=Math.random()*100+"vw";
        conf.style.top="-10px";

        conf.style.background=
        `hsl(${Math.random()*360},100%,50%)`;

        conf.style.borderRadius="50%";

        document.body.appendChild(conf);

        let duration=3000+Math.random()*3000;

        conf.animate([
        {
            transform:"translateY(0)"
        },
        {
            transform:
            `translateY(${window.innerHeight+200}px)`
        }
        ],{
            duration:duration
        });

        setTimeout(()=>{
            conf.remove();
        },duration);
    }
}

function openLetter(){

    document.getElementById(
    "letterCard").style.display="block";

    confetti();

    const message = `

Happy Birthday Sredha ❤️

Today is your special day and I wanted
to make something special just for you.

You are someone I truly admire.

Your smile, your kindness and the way
you make ordinary moments feel brighter
are things that make you unique.

I wanted to tell you something from my heart.

Over time you have become very special
to me and I genuinely enjoy every moment
I get to know more about you.

No matter what happens in the future,
I wish you endless happiness, success,
good health and beautiful memories.

Thank you for being the wonderful person
you are.

Happy Birthday once again 🌹❤️

With Warm Wishes
`;

    const target =
    document.getElementById("typing");

    target.innerHTML="";

    let i=0;

    function type(){

        if(i < message.length){

            target.innerHTML +=
            message.charAt(i);

            i++;

            setTimeout(type,30);
        }
    }

    type();

    window.scrollTo({
        top:document.body.scrollHeight,
        behavior:"smooth"
    });
}
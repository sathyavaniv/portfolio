import { useSelector } from "react-redux"

export default function Hero() {
    const heroData = useSelector((state) => state.contact);
    console.log(heroData, 'heroData');
    return (
        <section>
            <div class="relative isolate px-6 pt-14 lg:px-8 herobanner" id="hero">
                <div class="mx-auto max-w-2xl py-32 sm:py-48 lg:py-10">
                    <div class="hidden sm:mb-8 sm:flex sm:justify-center">
                        <div class="relative rounded-full px-3 py-1 ring-1 ring-gray-900/10 hover:ring-gray-900/20">
                            Hi Am Sathyavani <a href="#" class="font-semibold text-indigo-600"><span aria-hidden="true" class="absolute inset-0"></span>Read more <span aria-hidden="true">&rarr;</span></a>
                        </div>
                    </div>
                    <div class="text-center">
                        <h1 class="text-5xl font-semibold tracking-tight text-balance text-gray-900 sm:text-7xl">React Frontend Developer</h1>
                        <p class="mt-8 text-lg font-medium text-pretty text-wite">A detail oriented front-end developer skilled in building interactive, scalable, and high performance web interfaces. Proficient in React JS, HTML, CSS, JavaScript (ES6), AEM Cloud and Edge Delivery Services (EDS). </p>
                        <div class="mt-10 flex items-center justify-center gap-x-6">
                            <a href="#projects" class="rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">Get started</a>
                        </div>
                    </div>
                </div>
            </div>
        </section >
    )
}
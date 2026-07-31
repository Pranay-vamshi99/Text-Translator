import React from "react"

function Hero() {
    return (
        <section class="px-4 md:px-8 mt-6">
            <div class="max-w-7xl mx-auto">
                <div class="grid lg:grid-cols-2 justify-center items-center gap-x-12 gap-y-16">
                    <div class="aspect-[77/82] max-w-lg mx-auto lg:max-w-full">
                        <img src="https://readymadeui.com/images/mobile-app-img-3.webp" alt="mobile app"
                            class="w-full h-full object-contain" />
                    </div>

                    <div class="max-w-3xl max-lg:mx-auto max-lg:text-center">
                        <h1 class="text-4xl text-slate-900 font-bold !leading-tight mb-6 md:text-5xl">Simple
                            <span class="text-blue-700">Solutions</span> for Complex Problems</h1>
                        <p class="text-slate-600 text-lg leading-relaxed">Showcase your products and connect
                            with your audience. Our all-in-one platform helps you manage operations and boost visibility — whether
                            you're in fashion, beauty, wellness, or beyond.</p>

                        <div class="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
                            <a href="#"
                                class="py-2.5 px-4 text-sm rounded-md font-semibold text-white border border-blue-600 bg-blue-600 hover:bg-blue-700 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
                                Get Started Free
                            </a>
                            <a href="#"
                                class="py-2.5 px-4 text-slate-900 text-sm font-semibold rounded-md bg-white border border-slate-300 transition-colors hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
                                Integrations
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
export default Hero
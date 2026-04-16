const Highlights = () => {
  return (
    <div dangerouslySetInnerHTML={{ __html: `    <!-- Company Highlights Section Start -->
    <div class="company-highlights-section mb-120">
        <div class="row g-0">
            <div class="col-lg-6">
                <div class="highlights-img-wrapper">
                    <div class="swiper home1-highlights-banner-slider">
                        <div class="swiper-wrapper">
                            <div class="swiper-slide">
                                <div class="highlights-img-area">
                                    <img src="https://demo.egenslab.com/html/onetrack/preview/assets/img/home1/company-highlights-img1.jpg" alt="">
                                </div>
                            </div>
                            <div class="swiper-slide">
                                <div class="highlights-img-area">
                                    <img src="https://demo.egenslab.com/html/onetrack/preview/assets/img/home1/company-highlights-img2.jpg" alt="">
                                </div>
                            </div>
                            <div class="swiper-slide">
                                <div class="highlights-img-area">
                                    <img src="https://demo.egenslab.com/html/onetrack/preview/assets/img/home1/company-highlights-img3.jpg" alt="">
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="slider-btn-grp">
                        <div class="slider-btn banner-slider-prev">
                            <svg width="14" height="14" viewBox="0 0 14 14" xmlns="http://www.w3.org/2000/svg">
                                <g>
                                    <path
                                        d="M12.9999 11C10.4999 10 7.99988 5 6.99988 2C5.99988 5 4.49988 9.5 0.999878 11"
                                        stroke-width="1.5" stroke-linecap="round" />
                                </g>
                            </svg>

                        </div>
                        <div class="franctional-pagi1"></div>
                        <div class="slider-btn banner-slider-next">
                            <svg width="14" height="14" viewBox="0 0 14 14" xmlns="http://www.w3.org/2000/svg">
                                <g>
                                    <path d="M13.0004 3C10.5004 4 8.00037 9 7.00037 12C6.00037 9 4.50037 4.5 1.00037 3"
                                        stroke-width="1.5" stroke-linecap="round" />
                                </g>
                            </svg>

                        </div>
                    </div>
                </div>
            </div>
            <div class="col-lg-6">
                <div class="company-highlights-info">
                    <table>
                        <tbody>
                            <tr>
                                <td>
                                    <h2>Assets</h2>
                                </td>
                                <td>
                                    <h2> <span>>></span> 46,000</h2>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <h2>Destinations</h2>
                                </td>
                                <td>
                                    <h2>54,000</h2>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <h2>Transits</h2>
                                </td>
                                <td>
                                    <h2> <span>>></span> 54,000</h2>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                    <div class="line">
                        <svg height="6" viewBox="0 0 602 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M5 2.5L0 0.113249V5.88675L5 3.5V2.5ZM597 3.5L602 5.88675V0.113249L597 2.5V3.5ZM4.5 3V3.5H597.5V3V2.5H4.5V3Z"
                                fill="#020202" fill-opacity="0.15" />
                        </svg>
                    </div>
                    <span>OneTrack Operational Highlights: Assets, Destinations, and Transits.</span>
                    <div class="vector">
                        <img src="https://demo.egenslab.com/html/onetrack/preview/assets/img/home1/vector/company-highlights-vector.svg" alt="">
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!-- Company Highlights Section End -->
` }} />
  )
}

export default Highlights

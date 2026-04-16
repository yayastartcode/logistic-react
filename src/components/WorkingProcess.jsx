const WorkingProcess = () => {
  return (
    <div dangerouslySetInnerHTML={{ __html: `    <!-- Working Step Section Start -->
    <div class="working-section mb-120">
        <div class="container">
            <div class="row gy-5 gy-4">
                <div class="col-lg-4 col-md-6 col-sm-6 wow animate fadeInDown" data-wow-delay="200ms"
                    data-wow-duration="1500ms">
                    <div class="single-step">
                        <div class="number">
                            <span>01</span>
                        </div>
                        <div class="content">
                            <h3>Request A Quote</h3>
                            <p>To quick response & fast delivery to fill the request form.</p>
                        </div>
                    </div>
                </div>
                <div class="col-lg-4 col-md-6 col-sm-6 wow animate fadeInUp" data-wow-delay="400ms"
                    data-wow-duration="1500ms">
                    <div class="single-step">
                        <div class="number">
                            <span>02</span>
                        </div>
                        <div class="content">
                            <h3>Delivery Cargo</h3>
                            <p>Track your cargo ship by using tracking ID.</p>
                        </div>
                    </div>
                </div>
                <div class="col-lg-4 col-md-6 col-sm-6 wow animate fadeInDown" data-wow-delay="600ms"
                    data-wow-duration="1500ms">
                    <div class="single-step">
                        <div class="number">
                            <span>03</span>
                        </div>
                        <div class="content">
                            <h3>Track Shipment</h3>
                            <p>Final destination, to get satisfcation with your buisness.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!-- Working Step Section End -->
` }} />
  )
}

export default WorkingProcess

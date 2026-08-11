import { useState } from "react";
import { useNavigate } from "react-router-dom";

import "./Feedback.css";


const Feedback = () => {


    const navigate = useNavigate();



    const [rating,setRating] = useState(0);

    const [comment,setComment] = useState("");

    const [satisfaction,setSatisfaction] = useState("");

    const [submitted,setSubmitted] = useState(false);





    const handleSubmit = (e) => {


        e.preventDefault();



        const feedback = {


            rating,

            comment,

            satisfaction,

            date:new Date().toISOString()


        };



        localStorage.setItem(

            "feedback",

            JSON.stringify(feedback)

        );



        setSubmitted(true);


    };





    return (

        <section className="feedback-page">


            <div className="feedback-container">



                {

                    submitted ?


                    (

                        <div className="feedback-success">


                            <div className="feedback-icon">

                                ✓

                            </div>



                            <h1>

                                Thank You!

                            </h1>



                            <p>

                                Your feedback helps us improve.

                            </p>



                            <button

                                onClick={()=>
                                    navigate("/")
                                }

                            >

                                Back To Home

                            </button>



                        </div>

                    )


                    :


                    (


                    <>


                    <h1>

                        Share Your Feedback

                    </h1>



                    <p className="feedback-subtitle">

                        Tell us about your pizza experience

                    </p>





                    <form

                        onSubmit={handleSubmit}

                    >




                    {/* Rating */}


                    <div className="feedback-section">


                        <h3>

                            Rate Your Order

                        </h3>



                        <div className="stars">


                        {

                            [1,2,3,4,5].map(

                                (star)=>(


                                    <span

                                        key={star}

                                        onClick={()=>
                                            setRating(star)
                                        }

                                        className={
                                            star <= rating
                                            ?
                                            "active-star"
                                            :
                                            ""
                                        }

                                    >

                                        ★

                                    </span>


                                )

                            )

                        }


                        </div>


                    </div>







                    {/* Comment */}



                    <div className="feedback-section">


                        <h3>

                            Comments

                        </h3>



                        <textarea

                            value={comment}

                            onChange={(e)=>
                                setComment(e.target.value)
                            }

                            placeholder="Share your experience..."

                            required

                        />


                    </div>







                    {/* Satisfaction */}



                    <div className="feedback-section">


                        <h3>

                            How satisfied are you?

                        </h3>



                        <div className="satisfaction">



                        <label>

                            <input

                                type="radio"

                                value="Very Satisfied"

                                checked={
                                    satisfaction === "Very Satisfied"
                                }

                                onChange={(e)=>
                                    setSatisfaction(e.target.value)
                                }

                            />

                            😊 Very Satisfied


                        </label>





                        <label>

                            <input

                                type="radio"

                                value="Satisfied"

                                checked={
                                    satisfaction === "Satisfied"
                                }

                                onChange={(e)=>
                                    setSatisfaction(e.target.value)
                                }

                            />

                            🙂 Satisfied


                        </label>





                        <label>

                            <input

                                type="radio"

                                value="Neutral"

                                checked={
                                    satisfaction === "Neutral"
                                }

                                onChange={(e)=>
                                    setSatisfaction(e.target.value)
                                }

                            />

                            😐 Neutral


                        </label>





                        <label>

                            <input

                                type="radio"

                                value="Unsatisfied"

                                checked={
                                    satisfaction === "Unsatisfied"
                                }

                                onChange={(e)=>
                                    setSatisfaction(e.target.value)
                                }

                            />

                            ☹ Unsatisfied


                        </label>



                        </div>


                    </div>






                    <button

                        className="submit-feedback"

                        disabled={
                            rating===0 ||
                            !satisfaction
                        }

                    >

                        Submit Feedback

                    </button>



                    </form>


                    </>

                    )

                }




            </div>


        </section>

    );

};


export default Feedback;
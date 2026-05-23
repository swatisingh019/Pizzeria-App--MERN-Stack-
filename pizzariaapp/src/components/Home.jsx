import home1 from "../assets/home1.avif";
import home2 from "../assets/home2.jpg";
import home4 from "../assets/home4.jpg";

function Home() {
  return (
    <div className="home">
      <h2>Our Story</h2>
      <div className="content">
        <p>
          Every great pizza begins with a story — ours started with
           a simple dream: to bring people together over food that 
           feels like home. What began as a small kitchen experiment 
           soon grew into a passion for creating the softest, cheesiest, 
           crunchiest pizzas that could make any moment special.
           From the very first day, we believed that pizza is more 
           than just a meal — it’s a reason to laugh, share, and celebrate. 
           That belief inspired us to launch creative campaigns like the Fresh Pan 
           Pizza Best Excuse Awards, where fans shared their funniest reasons to 
           indulge in pizza. The overwhelming response proved what we already knew: 
           our pizza isn’t just food, it’s joy served in a box.
        </p>
        <p>
          As our journey continued, we saw how deeply people connected with our flavors. 
          Customers left performances midway, skipped football matches, and even invented 
          excuses just to savor our Tastiest Pan Pizza. Each slice became a symbol of comfort,
           a reward after a long day, or the centerpiece of family gatherings. But our story isn’t
            only about taste — it’s about community. 
            We’ve built traditions around contests, loyalty rewards, 
            and playful campaigns that invite everyone to be part of our journey. 
            Every promotion, every voucher, every badge has been our way of saying: 
            thank you for making us part of your story too.
        </p>
        <p>
          Today, we stand proud as a brand that blends authentic recipes, 
          modern creativity, and customer love. Our mission remains simple: 
          to keep serving pizzas that spark happiness, one slice at a time.
        </p>
      </div>

      <br />

      <div className="box1">
        <div>
          <img src={home1} alt="" width = "400px" height = "250px" style={{borderRadius:"15px"}}/>
        </div>

        <div className="box12">
            <h3>Ingredients</h3>
            <p>
              We use only the freshest and finest ingredients to craft every pizza. 
              From hand-kneaded dough prepared daily to rich tomato sauces simmered 
              with herbs, our recipes are built on quality. We use creamy, perfectly 
              melted cheeses and a wide variety of crisp vegetables and premium meats, 
              ensuring every slice is bursting with flavor. For us, great taste begins 
              with great ingredients.
            </p>
        </div>
      </div>

      <br />
      
      <div className="box1">
        <div className="box13">
            <h3>Our Chefs</h3>
            <p>
              We use only the freshest and finest ingredients to craft every pizza. 
              From hand-kneaded dough prepared daily to rich tomato sauces simmered 
              with herbs, our recipes are built on quality. We use creamy, perfectly 
              melted cheeses and a wide variety of crisp vegetables and premium meats, 
              ensuring every slice is bursting with flavor. For us, great taste begins 
              with great ingredients.
            </p>
        </div>

        <div>
          <img src={home2} alt="" width = "400px" height = "250px" style={{borderRadius:"15px"}}/>
        </div>
      </div>

      <br />

      <div className="box2">
        <div>
          <img src={home4} alt="" width = "400px" height = "250px" style={{borderRadius:"15px"}}/>
        </div>

        <div className="box14">
            <h3>45 Minutes Delivery</h3>
            <p>
              We guarantee fast and reliable pizza delivery within 45 minutes, ensuring 
              customers receive fresh, hot, and delicious pizzas right at their doorstep. 
              Our delivery service focuses on maintaining food quality and customer satisfaction. 
              Orders are prepared quickly and delivered with care for the best dining experience.
            </p>
        </div>
      </div>
    </div>
  )
}

export default Home
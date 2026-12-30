import { External, linktree } from './ui'

export function About() {
  return <section className="inside">
    <small>About us</small>
    <h1>News and Publication Society</h1>
    <div className="about">
      <div>
        <p>NAPS is the student media house of Birla Institute of Technology, Mesra, in Ranchi, Jharkhand. Our reporters cover campus events, interview alumni and visiting speakers, and share institute announcements with students.</p>
        <h2>Inside the society</h2>
        <p>Our <a href="#editorials">editorials</a> bring student perspectives to questions of culture, politics, science and identity in English and Hindi. We also publish <a href="#editions">summer and winter issues</a>.</p>
        <p>Through events such as JournoCon, Vox Populi and The Journalist Hour, students practise reporting, interviewing and creative writing.</p>
        <h2>Get in touch</h2>
        <p>For submissions, media enquiries and recruitment updates, visit <External url={linktree}>NAPS on Linktree</External>.</p>
        <p><External url="https://bitmesra.ac.in/UploadedDocuments/admindsw/files/Club%20and%20Societies%20details%20_18%20_19.pdf#page=17">Institute club profile</External> &nbsp;
          <External url="https://www.cygnusadvertising.in/cldoc/BITM-NL-Oct-2024.pdf#page=15">BIT by BIT</External></p>
      </div>
      <figure>
        <img src="https://upload.wikimedia.org/wikipedia/commons/8/8e/Bitmesra.JPG" onError={e => e.currentTarget.hidden = true} alt="BIT Mesra"/>
        <figcaption><External url="https://commons.wikimedia.org/wiki/File:Bitmesra.JPG">BIT Mesra main building by Pray4sid</External> · <External url="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</External></figcaption>
      </figure>
    </div>
  </section>
}

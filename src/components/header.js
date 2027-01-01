import React from "react"
import {useStaticQuery, graphql} from 'gatsby';
import Slider from "react-slick";
import ButtonArrow from '../assets/vectors/arrow-icon.svg'
import SearchIcon from "../assets/vectors/SearchIcon_x2.svg"

import { getImage } from "gatsby-plugin-image"
import HeroImage from "./heroImage"


const Header = ({ children, page, data, sizing }) => {

  var settings = {
    draggable: true,
    arrows: false,
    infinite: true,
    variableWidth: false,
    autoplay: true,
    autoplaySpeed: 4000,
  };

  // const headerQuery = useStaticQuery(graphql`
  //   query headerQuery {
  //       markdownRemark(frontmatter: {template: {eq: "index-page"}}) {
  //         frontmatter {
  //           header_slides {
  //             title
  //             excerpt
  //             header_image {
  //               childImageSharp {
  //                 gatsbyImageData
  //               }
  //               publicURL
  //             }
  //             cta {
  //               ctaType
  //               ctaText
  //               ctaLink
  //             }
  //           }
  //         }
  //       }
  //     }
  // `);

  const HeaderData = data
  console.log("page", page)
  if (HeaderData && HeaderData.length) {
    return (
      <Slider className="hero-slider-container" {...settings}>
      {
        HeaderData && HeaderData.map((headerSlide, index) => {
          const image = getImage(headerSlide.header_image)
          return (
            <section class="hero-holder hero-section hero-content-slide" key={index}>
              <HeroImage image={image} />
              <div class="hero-content">
                <div class="hero-slide">
                  <div class="max-width">
                    <div class="hero-text">
                      <h1 dangerouslySetInnerHTML={{ __html: headerSlide.title }}></h1>
                      <p>
                          {headerSlide.excerpt}
                      </p>
                      {headerSlide.cta && <a href={headerSlide.cta.ctaLink} class="hero-button" tabindex="-1">{headerSlide.cta.ctaText} <img className="icon arrow-icon" src={ButtonArrow}></img></a>}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )
        })
      }
      </Slider>
    )
  }
  else if (HeaderData && HeaderData.header_image) {
    const image = getImage(HeaderData.header_image)
    let newExcerpt = HeaderData.excerpt.replace(/\*\*(.*?)\*\*/g, '<b>$1</b>')
    console.log("EDITIED", newExcerpt)
    return (
      <div className="hero-slider-container">
        <section class="header-banner about-banner">
          <HeroImage image={image} />
          <div class="max-width">
              <h1 dangerouslySetInnerHTML={{ __html: HeaderData.title }}></h1>
              {sizing ? <p style={{maxWidth: "622px"}} dangerouslySetInnerHTML={{ __html: newExcerpt }}></p> : <p dangerouslySetInnerHTML={{ __html: newExcerpt }}></p>}
              {HeaderData.cta && <a href={HeaderData.cta.ctaLink} class="hero-button" tabindex="-1">{HeaderData.cta.ctaText} <img className="icon arrow-icon" src={ButtonArrow}></img></a>}
          </div>
        </section>
    </div>
    )
  }
  else if (HeaderData && HeaderData.header_image === undefined) {
    let newExcerpt = HeaderData.excerpt.replace(/\*\*(.*?)\*\*/g, '<b>$1</b>')
    console.log("EDITIED", newExcerpt)

    if(page == "donate") {
      return (
        <div className="hero-slider-container">
        <section class="page-banner donate-page-banner">
            <div class="max-width">
            {HeaderData.subtitle ? <h4 dangerouslySetInnerHTML={{ __html: HeaderData.subtitle }}></h4> : <div></div>}
                <h1 dangerouslySetInnerHTML={{ __html: HeaderData.title }}></h1>
  {              sizing ? <p style={{maxWidth: "622px"}} dangerouslySetInnerHTML={{ __html: newExcerpt }}></p> : <p dangerouslySetInnerHTML={{ __html: newExcerpt }}></p>
  }              {/**<form action="" class="content-search">
                    <input type="text" placeholder="Search Media..." />
                    <button>
                        <img className="icon search-icon" src={SearchIcon} />
                    </button>
                </form>*/}
            </div>
        </section>
        </div>
      )
    }
    else {
      return (
        <div className="hero-slider-container">
        <section class="page-banner media-banner">
            <div class="max-width">
            {HeaderData.subtitle ? <h4 dangerouslySetInnerHTML={{ __html: HeaderData.subtitle }}></h4> : <div></div>}
                <h1 dangerouslySetInnerHTML={{ __html: HeaderData.title }}></h1>
  {              sizing ? <p style={{maxWidth: "622px"}} dangerouslySetInnerHTML={{ __html: newExcerpt }}></p> : <p dangerouslySetInnerHTML={{ __html: newExcerpt }}></p>
  }              {/**<form action="" class="content-search">
                    <input type="text" placeholder="Search Media..." />
                    <button>
                        <img className="icon search-icon" src={SearchIcon} />
                    </button>
                </form>*/}
            </div>
        </section>
        </div>
      )
    }
  }
  else if (!HeaderData) {
    return(
      <div className="hero-slider-container">
        <section class="page-banner donate-page-banner">
            <div class="max-width">
                <h1>Privacy Policy</h1>
            </div>
        </section>
      </div>
    )
  }


}

export default Header

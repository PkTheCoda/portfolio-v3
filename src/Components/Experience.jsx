import React from 'react'
import { motion } from 'framer-motion'
import h4ilogo from '../assets/h4ilogo.webp'
import ultralogo from '../assets/ultralogo.svg'
// Skyline cutouts are made from CC0 / public-domain photos on Wikimedia Commons (no attribution required):
// Austin: "Buildings in Austin, Texas - DSC09134.jpg", NYC: "Manhattan skyline from Ellis Island (24298999516).jpg",
// Richmond: "Richmond, Virginia from Jefferson Park.jpg", UIUC (Illini Union): "IllinoisQuad.jpg"
// The NYC and Austin cutouts are toned in the company's brand colour at the top, blending to slate at street level.
import austinSkyline from '../assets/skyline-austin.webp'
import nycSkyline from '../assets/skyline-nyc.webp'
import richmondSkyline from '../assets/skyline-richmond.webp'
import uiucSkyline from '../assets/skyline-uiuc.webp'
import { HiOutlineExternalLink } from "react-icons/hi";
import { SiIbm } from "react-icons/si";
// Artwork from Datadog's press kit (datadoghq.com/about/resources), with the dog mark scaled down to match the wordmark's height
import datadogLogo from '../assets/datadog-logo.svg'

const Experience = () => {
  const experiences = [
    {
        company: 'Datadog',
        // A `logo` stands in for the title text: both companies' logos already spell out the name
        logo: { src: datadogLogo, className: 'h-[19px] w-auto' },
        position: 'Software Engineer Intern',
        description: 'Incoming Summer 2027',
        skyline: { src: nycSkyline, alt: 'Lower Manhattan skyline, New York City', width: 768, height: 444, fade: [0, 13] },
    },
    {
        company: 'IBM',
        // viewBox trims the icon's empty rows so the 8-bar logo fills its box
        logo: { icon: SiIbm, color: '#0F62FE', viewBox: '0 7.5 24 9', className: 'w-12 h-[18px]' },
        position: 'Information Architecture Intern',
        dateRange: 'Summer 2026',
        description: "Built internal tools for ibm.com and worked on AI-powered product search.",
        skyline: { src: austinSkyline, alt: 'Downtown Austin, Texas skyline', width: 768, height: 444, fade: [0, 13] },
    },
    {
        image: h4ilogo,
        company: 'Hack4Impact @ UIUC',
        position: 'Tech Lead',
        dateRange: 'Sept. 2025 — Present',
        description: 'Leading a team of 5 developers to build a kit fulfillment system for a cancer care nonprofit.',
        link: 'https://uiuc.hack4impact.org/',
        tools: ['React', 'Tailwind CSS', 'TypeScript', 'Python', 'Supabase', 'MongoDB', 'PostgreSQL', 'Figma'],
        skyline: { src: uiucSkyline, alt: 'Illini Union on the Main Quad, University of Illinois', width: 768, height: 444, fade: [0, 13] },
    },
    {
        image: 'https://thryvedesign.com/assets/thryvelogo1-UwUeg4tf.png',
        company: 'ThryveDesign',
        position: 'Founder + Developer/Designer',
        dateRange: 'Sept. 2024 — May 2026',
        description: "Ran a web agency that shipped 25+ client sites and made $20k+ in revenue.",
        link: 'https://thryvedesign.com/',
        tools: ['HTML', 'React', 'Tailwind CSS', 'Figma', 'Wordpress', 'Project-Specific Tech'],
        skyline: { src: richmondSkyline, alt: 'Downtown Richmond, Virginia skyline', width: 768, height: 444, fade: [0, 13] },
    },
    {
        image: ultralogo,
        company: 'UpAhead',
        position: 'Spring Software Engineering Intern',
        dateRange: 'Dec. 2025 — Feb. 2026',
        description: 'Built and maintained core full-stack features across web and mobile platforms for UpAhead, an edtech platform used by 25K+ students worldwide.',
        link: 'https://www.upahead.online/',
        tools: ['React', 'Tailwind CSS', 'Firebase', 'Amplitude'],
    },
    {
        image: ultralogo,
        company: 'Ultra (YC W24)',
        archived: true, // kept for reference, not rendered
        position: 'Software Engineering Intern',
        dateRange: 'Summer 2025',
        description: 'Helped fully design + develop features/pages like the landing page, career simulation and redesign critical features like the college simulation platform, roadmap, etc.',
        tools: ['React', 'Tailwind CSS', 'TypeScript', 'MySQL', 'Pinecone (Vector Database)'],
    },
  ]

  // Fades the skyline's left edge out toward the text column so it never sits hard against the copy
  const skylineMask = ([from, to]) => {
    const at = (t) => `${from + (to - from) * t}%`;
    const gradient = `linear-gradient(to right, transparent ${at(0)}, rgba(0,0,0,.1) ${at(0.35)}, rgba(0,0,0,.5) ${at(0.7)}, #000 ${at(1)})`;
    return { maskImage: gradient, WebkitMaskImage: gradient };
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  const titleVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  return (
    <motion.div 
      className='flex flex-col gap-y-2 font-semibold pb-4'
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
    >
        <motion.h3 
          className="one-title text-[#e06d43] relative mb-2"
          variants={titleVariants}
        >
          Current + Previous Work Experience
        </motion.h3>
        <motion.div 
          className='flex flex-col gap-y-4'
          variants={containerVariants}
        >
            {experiences.filter((experience) => !experience.archived).map((experience, index) => (
            <motion.div 
                key={index} 
                className={`
                    w-full p-8 rounded-md bg-gradient-to-b from-slate-200/40 to-slate-100 to-70% flex flex-col text-slate-600 text-base relative gap-y-4
                    ${experience.skyline ? 'max-sm:pb-36' : ''}
                    ${experience.dateRange ? 'max-sm:pt-12' : ''}
                    `
                }
                variants={cardVariants}
            >
                {experience.skyline && (
                    <div className='absolute inset-0 overflow-hidden rounded-md pointer-events-none'>
                        <img
                            src={experience.skyline.src}
                            alt={experience.skyline.alt}
                            loading='lazy'
                            decoding='async'
                            width={experience.skyline.width}
                            height={experience.skyline.height}
                            className='absolute bottom-0 right-0 max-w-none h-auto w-52 sm:w-64'
                            style={skylineMask(experience.skyline.fade)}
                        />
                    </div>
                )}

                {/* The date is a chip in the card's top corner; on small screens the card gets extra top padding so the chip has its own row above the title */}
                {experience.dateRange && (
                    <span className='absolute top-4 right-4 px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold border border-slate-300'>
                        {experience.dateRange}
                    </span>
                )}

                <div className='relative'>
                    <h2 className='text-slate-900 text-lg flex items-center gap-x-2 min-h-7'>
                        {experience.logo?.src && (
                            <img src={experience.logo.src} alt='' aria-hidden='true' className={experience.logo.className} />
                        )}
                        {experience.logo?.icon && (
                            <experience.logo.icon
                                aria-hidden='true'
                                viewBox={experience.logo.viewBox}
                                className={experience.logo.className}
                                style={{ color: experience.logo.color }}
                            />
                        )}
                        {experience.logo ? (
                            <span className='sr-only'>{experience.company}</span>
                        ) : experience.link ? (
                            <a href={experience.link} target='_blank' rel='noreferrer' className='group underline-offset-4 hover:underline'>
                                {experience.company}
                                <HiOutlineExternalLink className='inline-block size-4 ml-1.5 -mt-0.5 text-slate-400 transition-colors duration-150 group-hover:text-slate-900' />
                            </a>
                        ) : experience.company}
                    </h2>
                    <h3>
                        {experience.position}
                    </h3>
                </div>

                <p className={`font-normal relative ${experience.skyline ? 'sm:max-w-[56%] sm:text-balance' : ''}`}>
                    {experience.description}
                </p>

            {/* {experience.tools && (
            <div className="relative flex flex-wrap gap-2">
                {experience.tools.map((tool, i) => (
                <span
                    key={i}
                    className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold border border-slate-300"
                >
                    {tool}
                </span>
                ))}
            </div>
            )} */}

                

            </motion.div>
            ))}
        </motion.div>
    </motion.div>
  )
}

export default Experience
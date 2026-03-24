import Container from '../reuse/container'

const Resume = () => {

    const skills = [
        {note: "Html", filtre: "front", level: 200}, 
        {note: "Css", filtre: "front", level: 200}, 
        {note: "JavaScript", filtre: "front", level: 50}, 
        {note: "Reactjs", filtre: "front", level: 100}, 
        {note: "Taillwind", filtre: "front", level: 150}, 
        {note: "TypeScript", filtre: "front", level: 20}, 
        {note: "Nextjs", filtre: "front", level: 10}, 
        {note: "Figma", filtre: "design", level: 50}, 
        {note: "Canva", filtre: "design", level: 70}, 
        {note: "Inkscape", filtre: "design", level: 40}, 
        {note: "Malagasy", filtre: "langue", level: 150}, 
        {note: "Français", filtre: "langue", level: 200}, 
        {note: "Anglais", filtre: "langue", level: 50}
    ]

  return (
    <section className='w-full min-h-screen bg-gray-50' id='Resume'>
        <Container parent='section'>
            <h2 className='text-gray-950 font-bold text-xl'>Resume</h2>
            <div className='flex-between gap-20'>
                <p className='w-1/2'>
                    Lorem ipsum dolor, sit amet consectetur adipisicing elit. Facere, exercitationem dolorem! Non tempore, dolores ipsum ullam illo nobis quos cum modi pariatur assumenda asperiores, quisquam velit magnam iste eos natus?
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit. Inventore, earum! Excepturi repellendus ex aliquid beatae ullam neque atque iure molestias autem itaque voluptate, quisquam voluptatum inventore quod debitis assumenda necessitatibus.
                </p>
                <div className='w-1/2 h-50 rounded-xl bg-blue-950' />
            </div>
            <div>
                <h3 className='font-medium'>Skills</h3>
                <div className='flex justify-center items-end gap-1'>
                    {skills.map(skl => (
                        <div key={skl.note} className='col-center p-2'>
                            <div className={`w-10 ${skl.filtre == "front" ? "bg-blue-500" : skl.filtre == "design" ? "bg-purple-500" : "bg-green-500"}`}
                                style={{height: `${skl.level}px`}}
                            />
                            <span>{skl.note}</span>
                        </div>
                    ))}
                </div>
            </div>
        </Container>
    </section>
  )
}

export default Resume
import Container from '../reuse/container'


const Service = () => {

    const services = [
        {
            title: "Création Web", 
            texte: "", 
        }, 
        {
            title: "UI/UX Design", 
            texte: "", 
        }, 
        {
            title: "Illustration", 
            texte: "", 
        }
    ]

  return (
    <section className='w-full h-screen'>
        <Container parent='section' className='text-gray-900'>
            <div>
                <h2 className='text-2xl text-gray-950 font-bold'>Mes services</h2>
                <p>
                    Lorem ipsum dolor sit, amet consectetur adipisicing elit. Vitae nesciunt vel, inventore iusto laudantium cumque facilis facere ex, incidunt rem officiis, recusandae nulla! Delectus cupiditate aspernatur expedita veniam nam eveniet.
                </p>
            </div>
            <div className='flex-center gap-10 text-center'>
                {services.map(serv => (
                    <article key={serv.title} className='p-6 rounded-xl shadow-lg min-h-40 col-center'>
                        <h3 className='font-bold'>{serv.title}</h3>
                        <p className='text-sm'>
                            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatum neque mollitia ex quaerat est quia pariatur, in repellat ipsum laborum, esse delectus nulla sed magnam reprehenderit a quos quis dicta!
                        </p>
                    </article>
                ))}
            </div>
        </Container>
        
    </section>
  )
}

export default Service
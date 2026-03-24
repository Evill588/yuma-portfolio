import Container from '../reuse/container'

const Hero = () => {

        const heure = new Date;

    const me = {
        nom: "Yvan Modeste", 
        role: "Web Developer + UI/UX Designer"
    }

  return (
    <div className='w-full h-full flex-center'>
        <Container parent='header' className='flex-between gap-10 px-20'>
            <div className='w-1/2'>
                <p className='text-5xl text-gray-800'>
                    {heure.getHours() >= 16 ? "Bonjour" : "Bonsoir"}
                </p>
                <h1 className='text-7xl text-gray-900 font-bold'>{me.nom}</h1>
                <p className='text-3xl text-gray-800 p-1 bg-blue-200 rounded-md'>{me.role}</p>
                <p className='text-sm'>
                    Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ratione ducimus repellat esse fugiat provident ab optio repellendus explicabo ea? Velit quibusdam doloremque atque dolore commodi consectetur, unde non voluptatum numquam?
                </p>
            </div>
            <div className='w-100 h-50 bg-amber-600 rounded-xl'/>
        </Container>
    </div>
  )
}

export default Hero
import data from '../data/data.json';

export const Profile = () => {
    console.log(data)

    return (
        <>
            {
                data && data.profile.map((el) => (
                    <main key={el.name}>
                        <section className="child1">
                            <div className="info">
                                <h3 name="name">name: {el.name}</h3>
                                <p name="profile">profile: {el.designation}</p>
                                <div style={{"display": "flex"}}>
                                    <p>Skills :</p>
                                    <div style={{"display": "flex", "gap": "15px"}}>
                                        {el.skill.map((sl)=>(
                                            <p key={sl.skill}>{sl}</p>
                                        ))}
                                    </div>
                                </div>

                                <div className="platform-div">
                                    <p name="platform">platform:</p>
                                    {
                                        el && el.platform.map((els) => (
                                            <p key={els.name} style={{ borderRadius: '10px', padding: "1px 10px", background: els.color, color: "#ffff" }} name="platform">{els.name}</p>
                                        ))
                                    }
                                </div>
                            </div>

                            <div className="img-prf">
                                <img src={el.img} alt={el.name} />
                            </div>
                        </section>
                        <section className="child2">
                            {
                                el && el.socialMedia.map((elss) => (
                                    <div key={elss.rate} className="box-1">
                                        <h2>{elss.rate}</h2>
                                        <p>{elss.text1}</p>
                                        <div style={{ background: elss.color, padding: "10px 20px", borderRadius: "10px" }} className='img-ss'>
                                            <img style={{ background: elss.color }} src={elss.icon} alt={elss.text} />
                                            <p style={{ background: elss.color }}>{elss.text}</p>
                                        </div>
                                    </div>
                                ))
                            }
                        </section>

                    </main>
                )
            )
            }
        </>
    )
}
import ExploreBtn from "@/components/ExploreBtn";
import EventCard from "@/components/EventCard";
import events from "@/lib/constants"


const Page = () => {
    return (
        <section>
            <h1 className="text-center">Simplify event planning <br/>Amplify innovation</h1>
            <p className="text-center m-10">The ultimate event management platform for developer meetups, hackathons,
                and tech conferences.</p>
            <ExploreBtn/>
            <div className="mt-20 space-y-7">
                <h3> Featured Events</h3>
                <ul className="events">
                    {events.map((e) => (<li key={e.title}>
                        <EventCard {...e}/>
                    </li>))}
                </ul>
            </div>
        </section>
    )
}
export default Page

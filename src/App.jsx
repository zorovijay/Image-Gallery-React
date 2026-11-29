import ImageCard from "./Imagecard.jsx"

const images = [
    {
        id: 'coastal-light',
        imageUrl: 'https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=1000&q=85',
        title: 'Where the land ends',
        description: 'A quiet stretch of coast, shaped by the wind and the tide.',
        location: 'Big Sur, California',
    },
    {
        id: 'mountain-morning',
        imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85',
        title: 'First light',
        description: 'The peaks catch the morning sun before the valley wakes.',
        location: 'Dolomites, Italy',
    },
    {
        id: 'quiet-water',
        imageUrl: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=85',
        title: 'A softer kind of blue',
        description: 'Still water, open sky, and nowhere else to be.',
        location: 'Lake Braies, Italy',
    },
    {
        id: 'forest-path',
        imageUrl: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=85',
        title: 'Into the green',
        description: 'A path through old trees, cool shade, and dappled light.',
        location: 'Olympic National Park',
    },
    {
        id: 'desert-dusk',
        imageUrl: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1000&q=85',
        title: 'After the heat',
        description: 'Sandstone holds the last warmth of the day.',
        location: 'Arizona, USA',
    },
    {
        id: 'wildflower-field',
        imageUrl: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1000&q=85',
        title: 'A little wild',
        description: 'Small blooms make a whole meadow feel like a celebration.',
        location: 'Countryside, England',
    },
];

export default function App() {
    return (
        <>
            <main className="page-shell">
                <header className="page-header">
                    <a className="wordmark" href="#top" aria-label="Still and Somewhere home">
                        <span>Image Gallery Of Places</span>
                    </a>
                    <span className="header-note">A collection of places</span>
                </header>

                <section className="intro" id="top" aria-labelledby="page-title">
                    <h1 id="page-title">A little room<br />to <em>wander.</em></h1>
                    <p className="intro__copy">A collection of moments from out there. Save a little space for somewhere new.</p>
                </section>

                <section className="gallery" aria-label="Travel photograph collection">
                    {images.map((image, index) => (
                        <ImageCard key={image.id} image={image} index={index} />
                    ))}
                </section>

                <footer className="page-footer">
                    <span>Image Gallery Of Places</span>
                    <span>TAKE THE LONG WAY HOME</span>
                </footer>
            </main>
        </>
    );
}

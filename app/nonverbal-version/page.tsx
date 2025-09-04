export default function NonverbalPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-8">🎭</h1>
        <iframe 
          src="https://giphy.com/embed/Ju7l5y9osyymQ" 
          width="480" 
          height="360" 
          frameBorder="0" 
          className="giphy-embed"
          allowFullScreen
        />
        <p className="mt-4 text-muted-foreground">🎭</p>
      </div>
    </div>
  );
}

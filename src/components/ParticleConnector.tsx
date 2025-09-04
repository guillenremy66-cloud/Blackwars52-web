interface ParticleConnectorProps {
  className?: string;
}

export function ParticleConnector({ className = "" }: ParticleConnectorProps) {
  return (
    <div className={`absolute left-0 right-0 h-24 overflow-hidden ${className}`}>
      {/* Flowing particles that connect sections */}
      <div className="absolute inset-0 opacity-20">
        {/* Ice crystals */}
        <div className="absolute top-2 left-1/4 w-1 h-1 bg-blackwars-ice-blue rounded-full animate-drift glow-ice-box"></div>
        <div className="absolute top-6 right-1/3 w-1.5 h-1.5 bg-white rounded-full animate-float" style={{ animationDelay: "2s" }}></div>
        <div className="absolute top-10 left-1/2 w-0.5 h-0.5 bg-blackwars-ice-blue rounded-full animate-drift" style={{ animationDelay: "4s" }}></div>
        <div className="absolute top-14 left-1/6 w-1 h-1 bg-blackwars-gold rounded-full animate-float glow-gold-box" style={{ animationDelay: "1s" }}></div>
        <div className="absolute top-18 right-1/4 w-0.5 h-0.5 bg-white rounded-full animate-drift" style={{ animationDelay: "3s" }}></div>
        <div className="absolute top-22 left-3/4 w-1.5 h-1.5 bg-blackwars-ice-blue rounded-full animate-float" style={{ animationDelay: "5s" }}></div>
        
        {/* Secondary layer */}
        <div className="absolute top-4 right-1/5 w-0.5 h-0.5 bg-blackwars-gold rounded-full animate-drift" style={{ animationDelay: "0.5s" }}></div>
        <div className="absolute top-8 left-3/5 w-1 h-1 bg-white rounded-full animate-float" style={{ animationDelay: "2.5s" }}></div>
        <div className="absolute top-12 right-2/3 w-0.5 h-0.5 bg-blackwars-ice-blue rounded-full animate-drift" style={{ animationDelay: "1.5s" }}></div>
        <div className="absolute top-16 left-1/8 w-1 h-1 bg-blackwars-gold rounded-full animate-float" style={{ animationDelay: "3.5s" }}></div>
        <div className="absolute top-20 right-1/2 w-0.5 h-0.5 bg-white rounded-full animate-drift" style={{ animationDelay: "4.5s" }}></div>
      </div>
      
      {/* Gradient flow connecting sections */}
      <div className="absolute inset-0 background-flow opacity-10"></div>
      
      {/* Subtle energy streams */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blackwars-ice-blue/30 to-transparent animate-pulse"></div>
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blackwars-gold/30 to-transparent animate-pulse" style={{ animationDelay: "1s" }}></div>
    </div>
  );
}
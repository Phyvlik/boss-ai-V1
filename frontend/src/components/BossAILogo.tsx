export function BossAILogo({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 300 360"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Black background */}
      <rect width="300" height="360" fill="black" />
      
      {/* White circle background for character */}
      <circle cx="150" cy="120" r="100" fill="white" />
      
      {/* Head */}
      <g>
        {/* Hair - wavy top */}
        <path
          d="M 95 85 Q 90 70 105 65 Q 115 62 125 65 Q 140 65 145 75 Q 150 60 160 65 Q 180 70 190 85 Q 185 90 175 88 Q 165 85 160 90 Q 150 82 140 85 Q 135 82 130 85 Q 125 80 120 85 Q 110 80 105 88 Q 100 90 95 85 Z"
          fill="black"
        />
        
        {/* Face oval */}
        <ellipse cx="150" cy="110" rx="40" ry="50" fill="white" stroke="black" strokeWidth="2" />
        
        {/* Left ear */}
        <ellipse cx="108" cy="105" rx="8" ry="20" fill="white" stroke="black" strokeWidth="2" />
        
        {/* Right ear */}
        <ellipse cx="192" cy="105" rx="8" ry="20" fill="white" stroke="black" strokeWidth="2" />
        
        {/* Left sunglasses */}
        <rect x="110" y="95" width="28" height="20" rx="4" fill="black" stroke="black" strokeWidth="2" />
        
        {/* Right sunglasses */}
        <rect x="162" y="95" width="28" height="20" rx="4" fill="black" stroke="black" strokeWidth="2" />
        
        {/* Sunglasses bridge */}
        <rect x="140" y="102" width="20" height="8" fill="black" stroke="black" strokeWidth="1.5" />
        
        {/* Nose */}
        <line x1="150" y1="110" x2="150" y2="125" stroke="black" strokeWidth="2" />
        
        {/* Mouth - smile */}
        <path
          d="M 130 130 Q 150 140 170 130"
          stroke="black"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
      </g>
      
      {/* Suit jacket and body */}
      <g>
        {/* Neck */}
        <rect x="140" y="155" width="20" height="10" fill="white" stroke="black" strokeWidth="1.5" />
        
        {/* Left shoulder/arm */}
        <path
          d="M 115 165 L 95 175 Q 85 185 80 200"
          stroke="black"
          strokeWidth="16"
          fill="none"
          strokeLinecap="round"
        />
        
        {/* Right shoulder/arm */}
        <path
          d="M 185 165 L 205 175 Q 215 185 220 200"
          stroke="black"
          strokeWidth="16"
          fill="none"
          strokeLinecap="round"
        />
        
        {/* Suit jacket main body */}
        <path
          d="M 110 165 L 95 180 L 95 210 L 205 210 L 205 180 L 190 165 Z"
          fill="black"
          stroke="black"
          strokeWidth="1.5"
        />
        
        {/* White shirt/collar area */}
        <path
          d="M 130 170 L 130 205 L 170 205 L 170 170 Q 150 175 130 170"
          fill="white"
          stroke="black"
          strokeWidth="1.5"
        />
        
        {/* Tie */}
        <polygon points="148,175 152,175 156,200 150,205 144,200" fill="black" stroke="black" strokeWidth="1" />
        
        {/* Collar left */}
        <polygon points="130,170 138,178 132,175" fill="black" />
        
        {/* Collar right */}
        <polygon points="170,170 162,178 168,175" fill="black" />
        
        {/* Jacket lapels detail */}
        <line x1="125" y1="175" x2="118" y2="195" stroke="black" strokeWidth="2" />
        <line x1="175" y1="175" x2="182" y2="195" stroke="black" strokeWidth="2" />
        
        {/* Button on jacket */}
        <circle cx="150" cy="195" r="3" fill="white" stroke="black" strokeWidth="1" />
        
        {/* Lightning bolt / spark on left side */}
        <g fill="white">
          <polygon points="112,185 116,190 113,192 118,200 114,197 117,205 115,200 111,202 115,195 111,193 114,186" />
        </g>
        
        {/* Lightning bolt / spark on right side */}
        <g fill="white">
          <polygon points="188,185 184,190 187,192 182,200 186,197 183,205 185,200 189,202 185,195 189,193 186,186" />
        </g>
      </g>
      
      {/* BOSS AI text - white, centered below */}
      <text
        x="150"
        y="310"
        fontSize="56"
        fontWeight="900"
        fontFamily="Arial, sans-serif"
        textAnchor="middle"
        fill="white"
        letterSpacing="8"
      >
        BOSS AI
      </text>
    </svg>
  );
}

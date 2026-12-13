// A directional pulse and a shorter persistent tail on the selected route.
export const pathVertex = /* glsl */ `
  uniform vec3 source, target;
  uniform float strength, signalAt, density;
  varying float brightness, flare;
  void main() {
    float u = position.x;
    vec3 p = mix(source,target,u);
    float tail = smoothstep(signalAt - .29,signalAt,u) * (1. - smoothstep(signalAt,signalAt+.02,u));
    flare = exp(-abs(signalAt - u) * 86.);
    brightness = .14 + strength * (.28 + tail*.64) + flare;
    vec4 mv = modelViewMatrix * vec4(p,1.);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = max(1.3, density * (.031 + strength*.014 + tail*.063 + flare*.41));
  }
`;
export const pathFragment = /* glsl */ `
  varying float brightness, flare;
  void main(){
    float r = length(gl_PointCoord - .5) * 2.;
    if (r >= 1.) discard;
    float falloff = mix(1. - r, pow(1. - r, 5.), flare);
    vec3 light = mix(vec3(1.,.34,.055), vec3(1.,.85,.61), clamp(brightness*.83,0.,1.));
    gl_FragColor = vec4(light, falloff * brightness);
  }
`;

// A soft pool of light below each node, scaled with the active workflow step.
export const haloVertex = /* glsl */ `
  varying vec2 vUv;
  void main(){
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
  }
`;
export const haloFragment = /* glsl */ `
  uniform float strength, selection;
  uniform vec3 selectedColor;
  varying vec2 vUv;
  void main(){
    float d = length(vUv - .5) * 2.;
    float intensity = max(0., 1. - d);
    vec3 glow = mix(vec3(1.,.32,.045), selectedColor, selection);
    gl_FragColor = vec4(glow, intensity*intensity*strength);
  }
`;

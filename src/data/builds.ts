import type { ImageMetadata } from 'astro';
import f1Cad from '../assets/builds/f1-body-cad.png';
import arm3d from '../assets/builds/arm-3d.png';
import carrom from '../assets/builds/carrom.jpg';
import frc from '../assets/builds/frc-robot.png';
import keychain from '../assets/builds/keychain.jpg';
import movies from '../assets/builds/movies-list.png';

export interface Build {
  title: string;
  text: string;
  src: ImageMetadata;
  alt: string;
}

export const builds: Build[] = [
  {
    title: 'A 3D-printed F1 car',
    text: 'Modelled in CAD from one mirrored half, with a spline-drawn rear wing and wheels that spin freely on a two-part axle. The first wheels I printed were too small for the car to roll.',
    src: f1Cad,
    alt: 'A CAD model of a Formula 1 car body in papaya orange, shown on its construction planes.',
  },
  {
    title: 'A three-joint robot arm',
    text: 'Three servos positioned by 3D inverse kinematics in Arduino C++. It kept missing until we found a flipped y-axis and one mistranslated equation.',
    src: arm3d,
    alt: 'A small robot arm made of popsicle sticks and servos on a wooden base, with coordinate axes drawn over the photo.',
  },
  {
    title: 'A carrom board',
    text: 'Cut with a jigsaw, stained and lined by hand, with 19 printed pieces. Paint raised the surface, so the lines are marker.',
    src: carrom,
    alt: 'A handmade wooden carrom board with a red and black star at its centre and pockets in each corner.',
  },
  {
    title: 'An FRC intake',
    text: 'The drop-down roller intake for CircuitRunners’ 2024 robot: polycarbonate plates cut on the CNC, hex shafts and compliant wheels.',
    src: frc,
    alt: 'A competition robot with red bumpers numbered 1002 and a roller intake across its front.',
  },
  {
    title: 'A Mustang keychain',
    text: 'Contoured in Fusion 360 for the CNC. The detail was too fine for an eighth-inch bit, so it was printed instead.',
    src: keychain,
    alt: 'A white 3D-printed keychain in the shape of a running horse.',
  },
  {
    title: 'GT Movies Store',
    text: 'A Django store with search, reviews, a cart and order history, built for Objects and Design at Georgia Tech.',
    src: movies,
    alt: 'A web page listing four movies with posters and a search box.',
  },
];

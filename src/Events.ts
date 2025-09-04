import * as THREE from 'three';

type EventContext = {
    canvas: HTMLCanvasElement,
    scene: THREE.Scene,
    camera: THREE.PerspectiveCamera,
    renderer: THREE.WebGLRenderer
}

export type OnReady = (context: EventContext) => void;
export type OnUpdate = (context: EventContext) => void;

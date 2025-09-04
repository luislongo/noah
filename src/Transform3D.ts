import type { Script3D } from "./Script3D";
import { Vector3 } from "./math";

export class Transform3D implements Script3D {
    position: Vector3;
    rotation: THREE.Euler;
    scale: THREE.Vector3;

    constructor() {
        this.position = new THREE.Vector3(0, 0, 0);
        this.rotation = new THREE.Euler(0, 0, 0);
        this.scale = new THREE.Vector3(1, 1, 1);
    }

    start(): {}
    update(deltaTime: number): void {}
}
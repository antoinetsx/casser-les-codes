import * as THREE from 'three';
import { useEffect, useRef, useState } from 'react';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

export const Object = ({ content, name, show }) => {
    // Create a ref for the container div
    const containerRef = useRef(null);

    // State to track if the objectDesktop class should be applied
    const [isDesktop, setIsDesktop] = useState(window.innerWidth > 950);

    useEffect(() => {
        // Function to handle window resize and update isDesktop state
        const handleResize = () => {
            setIsDesktop(window.innerWidth > 950);
        };

        // Add event listener for window resize
        window.addEventListener('resize', handleResize);

        // Cleanup event listener on unmount
        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    useEffect(() => {
        // SCENE
        const scene = new THREE.Scene();

        // CAMERA
        const cameraObjet = new THREE.PerspectiveCamera(75, 1, 0.1, 1000); // Aspect ratio will be updated dynamically
        cameraObjet.position.set(1, 0, 0);

        // RENDERER
        const rendererObjet = new THREE.WebGLRenderer({ antialias: true });
        rendererObjet.setClearColor(0x000000, 0); // Set background color to transparent

        // Append the canvas to the container div
        if (containerRef.current) {
            containerRef.current.appendChild(rendererObjet.domElement);
        }

        // Resize handler to make the canvas fit its container
        const resizeRendererToDisplaySize = () => {
            const container = containerRef.current;
            if (container) {
                const width = container.clientWidth;
                const height = container.clientHeight;

                // Update renderer size
                rendererObjet.setSize(width, height);

                // Update camera aspect ratio and projection matrix
                cameraObjet.aspect = width / height;
                cameraObjet.updateProjectionMatrix();
            }
        };

        // Call resize function initially and on window resize
        resizeRendererToDisplaySize();
        window.addEventListener('resize', resizeRendererToDisplaySize);

        // CONTROLS
        const controlsObjet = new OrbitControls(cameraObjet, rendererObjet.domElement);

        // AMBIENT LIGHT
        const ambientLight = new THREE.AmbientLight(0xffffff, 1.3); // White light with intensity 1.3
        scene.add(ambientLight);

        // GLTF Loader
        const loader = new GLTFLoader();
        let loadedModel = null; // To track the loaded model for cleanup

        loader.load(
            `models/${name}.glb`,
            (gltf) => {
                const model = gltf.scene;
                model.name = name; // Use the 'name' prop for the model name
                model.traverse((node) => {
                    if (node.isMesh) {
                        node.castShadow = true;
                        node.receiveShadow = true;
                    }
                });
                scene.add(model);
                loadedModel = model; // Save reference to the loaded model
            },
            (xhr) => {
                console.log(`${name} : ${(xhr.loaded / xhr.total * 100).toFixed(2)}% loaded`);
            },
            (error) => {
                console.error(`An error occurred while loading ${name}`, error);
            }
        );

        // Animation loop
        const animationObjet = () => {
            controlsObjet.update();
            rendererObjet.render(scene, cameraObjet);
            requestAnimationFrame(animationObjet);
        };

        // Start the animation loop
        animationObjet();

        // Cleanup function
        return () => {
            if (loadedModel) {
                scene.remove(loadedModel); // Remove the model from the scene
            }
            if (containerRef.current) {
                containerRef.current.removeChild(rendererObjet.domElement); // Remove the canvas
            }
            rendererObjet.dispose(); // Dispose of the renderer
            window.removeEventListener('resize', resizeRendererToDisplaySize); // Cleanup resize listener
        };
    }, [name]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            const objectElement = document.getElementById('object');
            if (objectElement && !objectElement.contains(event.target)) {
                objectElement.style.display = 'none'; // Hide the .object element
            }
        };

        // Add event listener for clicks
        document.addEventListener('mousedown', handleClickOutside);

        // Cleanup event listener on unmount
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <div
            className={`object ${isDesktop ? 'objectDesktop' : ''}`}
            id='object'
        >
            <div ref={containerRef} className='objectModel'></div>
            <div className='objectText'>
                <span>{content[`${name}Titre`]}</span>
                <br /><br />
                {content[`${name}Texte`]}
            </div>
        </div>
    );
};

export default Object;

import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import AnswerPanel from '../components/AnswerPanel';
import Object from '../components/Object';


export const Home = ({ content }) => {
    const [shouldPrintHomeContent, setShouldPrintHomeContent] = useState(false);
    const [scene, setScene] = useState(null);
    const [clickedObject, setClickedObject] = useState(null); // State to track clicked object
    const [soundtrackVolume, setSoundtrackVolume] = useState(0.8); // Use state for soundtrackVolume
    const audioRef = useRef(null); // Ref to store the audio instance

    let currentlyLoading = "";

    const hideElement = (element) => {
        document.getElementById(element).style.display = 'none';
    };

    useEffect(() => {
        document.body.classList.add('homePage');

        return () => {
            document.body.classList.remove('homePage');
        };
    }, []);

    const setHintOpacity = (opacity) => {
        if (scene) {
            const hint = scene.getObjectByName('hint');
            if (hint) {
                const animateOpacity = (start, end, duration, callback) => {
                    const startTime = performance.now();

                    const animate = (currentTime) => {
                        const elapsedTime = currentTime - startTime;
                        const t = Math.min(elapsedTime / duration, 1);
                        const easedT = t * t * (3 - 2 * t);
                        const currentOpacity = start + easedT * (end - start);

                        hint.traverse((node) => {
                            if (node.isMesh && node.material) {
                                node.material.opacity = currentOpacity;
                                node.material.transparent = currentOpacity < 1;
                            }
                        });

                        if (t < 1) {
                            requestAnimationFrame(animate);
                        } else if (callback) {
                            callback();
                        }
                    };

                    requestAnimationFrame(animate);
                };

                animateOpacity(0, opacity, 0, () => {
                    setTimeout(() => {
                        animateOpacity(opacity, 0, 1000);
                    }, 1000);
                });
            }
        }
    };

    const printAnswer = () => {
        document.getElementById('answerPanel').style.display = 'block';
    };

    const muteSoundtrack = () => {
        setSoundtrackVolume((prevVolume) => (prevVolume === 0 ? 0.8 : 0));
    };

    useEffect(() => {
        // Update the audio volume in real-time when soundtrackVolume changes
        if (audioRef.current) {
            audioRef.current.volume = soundtrackVolume;
        }
    }, [soundtrackVolume]);

    useEffect(() => {
        const audio = new Audio('/soundtrack.mp3');
        audio.volume = soundtrackVolume;
        audio.loop = true;
        audioRef.current = audio; // Store the audio instance in the ref

        return () => {
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current = null;
            }
        };
    }, []);

    const printHomeContent = () => {
        return <div className='homeContent'>
            <h2>{content.concept}</h2>
            <div className='game'>
            <div className='gameRules' id='gameRules'>
                {content.rules1}
                <br /><br />
                {content.rules2}
                <button onClick={() => hideElement('gameRules')}>
                <span id='btnCloseNavbar'>
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="0.00231934" y="18.459" width="26.1059" height="2.17549" rx="1" transform="rotate(-45 0.00231934 18.459)" fill="black" />
                    <rect x="1.54053" width="26.1059" height="2.17549" rx="1" transform="rotate(45 1.54053 0)" fill="black" />
                    </svg>
                </span>
                </button>
            </div>

            <div className='gameUI'>
                <button onClick={muteSoundtrack} className={soundtrackVolume === 0 ? 'mute' : 'unmute'}>
                {soundtrackVolume === 0 ? content.unmute : content.mute}
                </button>
                <button onClick={printAnswer}>{content.code}</button>
                <button onClick={() => setHintOpacity(1)}>{content.hint}</button>
            </div>
            </div>
        </div>;
    };


    useEffect(() => {
        const newScene = new THREE.Scene();
        setScene(newScene);

        const center = new THREE.Vector3(1.08, 1.5, -5.5);
        const distanceCenter = new THREE.Vector3(-20, .1, 0);
        const outdoor = new THREE.Vector3(1.08, 1.3, -12);
        const distanceOutdoor = new THREE.Vector3(0, 0, -.5);
        let target = outdoor;
        let distance = distanceOutdoor;

        // CAMERA
        const aspect = window.innerWidth / window.innerHeight;
        const camera = new THREE.PerspectiveCamera(75, aspect, .01, 1000);
        camera.position.copy(outdoor.clone().add(distance));

        // RENDERER
        const renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        document.body.appendChild(renderer.domElement);
        renderer.setClearColor(0x000000, 0);
        renderer.render(newScene, camera);

        // CONTROLS
        const controls = new OrbitControls(camera, renderer.domElement);
        controls.target.copy(target);
        controls.enableRotate = true;
        controls.minPolarAngle = THREE.MathUtils.degToRad(60);
        controls.maxPolarAngle = THREE.MathUtils.degToRad(100);
        controls.maxDistance = 2;
        controls.zoomSpeed = 3;
        controls.update();

        // RESIZE
        const onResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setPixelRatio(window.devicePixelRatio);
            renderer.setSize(window.innerWidth, window.innerHeight);
        };

        window.addEventListener('resize', onResize);
        onResize();

        const animation = () => {
            controls.update();
            renderer.render(newScene, camera);
            requestAnimationFrame(animation);
        };

        animation();

        const hitboxes = [
            ['destroyer', '.4, .4, .6', '-1.8, .9, -3.9'],
            ['typewriter', '.4, .4, .4', '3, 1, -5.4'],
            ['gavel', '.3, .3, .3', '2.2, 1, -7.5'],
            ['picture', '.4, .5, .7', '-2, 1.55, -3.9'],
            ['book', '.3, .3, .3', '-.2, 1, -7.6']
        ];

        // Parcourir les hitboxes et créer des cubes
        hitboxes.forEach(([name, scale, position]) => {
            const geometry = new THREE.BoxGeometry();
            const material = new THREE.MeshBasicMaterial({
                color: 0xff0000, // Red color for visibility
                transparent: true, // Allow transparency
                opacity: 0, // Semi-transparent for better visibility
                depthTest: true, // Ensure proper rendering in the scene
            });
            const cube = new THREE.Mesh(geometry, material);
        
            cube.name = 'hitbox' + name;
        
            // Apply scale
            const [scaleX, scaleY, scaleZ] = scale.split(',').map(Number);
            cube.scale.set(scaleX, scaleY, scaleZ);
        
            // Apply position
            const [posX, posY, posZ] = position.split(',').map(Number);
            cube.position.set(posX, posY, posZ);
        
            // Add hitboxes to a specific layer (optional, for better control)
            cube.layers.set(2); // Assign hitboxes to layer 2
        
            // Add the cube to the scene
            newScene.add(cube);
        });

        // LIGHTS
        const ambientLight = new THREE.AmbientLight(0x5363B3, 0.3);
        newScene.add(ambientLight);

        const directionalLight = new THREE.PointLight(0xEFC550, 0.5, 180);
        directionalLight.position.set(2.8, 1.2, -5);
        directionalLight.scale.set(0.1, 0.1, 0.1);
        newScene.add(directionalLight);

        const directionalLight2 = new THREE.PointLight(0xEFC550, 1, 500);
        directionalLight2.position.set(-1.5, 1.8, -3.5);
        directionalLight2.scale.set(0.1, 0.1, 0.1);
        newScene.add(directionalLight2);

        const directionalLight4 = new THREE.PointLight(0xEFC550, 1, 500);
        directionalLight4.position.set(3, 1.8, -6);
        directionalLight4.scale.set(0.1, 0.1, 0.1);
        newScene.add(directionalLight4);

        // Create directionalLight3 and assign it to a specific layer
        const directionalLight3 = new THREE.PointLight(0xEFC550, .5, 3);
        directionalLight3.position.set(1.08, 1.3, -9.5);
        directionalLight3.layers.set(1); // Assign light to layer 1
        newScene.add(directionalLight3);

        // MODELS
        const toLoad = ['office', 'starting-room', 'door', 'objects', 'hint'];
        let loadedModels = 0;

        const checkAllModelsLoaded = () => {
            if (loadedModels === toLoad.length) {
                const loadingScreen = document.getElementById('loadingScreen');
                if (loadingScreen) {
                    loadingScreen.classList.add('hidden');
                }
            }
        };

        toLoad.forEach((modelName) => {
            const loader = new GLTFLoader();
            loader.load(
                `models/${modelName}.glb`,
                (gltf) => {
                    const model = gltf.scene;
                    model.name = modelName;
                    model.traverse((node) => {
                        if (node.isMesh) {
                            node.castShadow = true;
                            node.receiveShadow = true;

                            if (modelName === 'starting-room') {
                                node.material = new THREE.MeshBasicMaterial({ color: 0x000000 });
                            }

                            if (modelName === 'hint') {
                                node.material.transparent = true;
                                node.material.opacity = 0;
                            }

                            // Assign the door to the same layer as directionalLight3
                            if (modelName === 'door') {
                                node.layers.set(1); // Set door to layer 1
                            } else {
                                node.layers.set(0); // Ensure other models remain on the default layer
                            }
                        }
                    });

                    if (modelName === 'door') {
                        model.position.set(1.705, -0.185, -7.95);
                        model.rotation.y = THREE.MathUtils.degToRad(90);
                    } else {
                        model.position.set(0, 0, 0);
                    }

                    newScene.add(model);
                    loadedModels++;
                    checkAllModelsLoaded();
                },
                (xhr) => {
                    currentlyLoading = `${modelName} : ${(xhr.loaded / xhr.total) * 100}% loaded`;
                },
                (error) => {
                    console.error(`An error happened with ${modelName}`, error);
                }
            );
        });

        // Ensure the camera sees all layers
        camera.layers.enable(0); // Enable default layer
        camera.layers.enable(1); // Enable layer 1 for the door and light

        // SKYBOX
        const loader = new THREE.CubeTextureLoader();
        const skyboxtexture = loader.load([
            '/skybox/CNTower/posx.jpg',
            '/skybox/CNTower/negx.jpg',
            '/skybox/CNTower/posy.jpg',
            '/skybox/CNTower/negy.jpg',
            '/skybox/CNTower/posz.jpg',
            '/skybox/CNTower/negz.jpg',
        ]);
        newScene.background = skyboxtexture;

        const enterButton = document.getElementById('enter');
        const onEnterClick = () => {
            document.querySelector('.home').classList.add('hidden');

            const door = newScene.getObjectByName('door');
            if (door) {
                const startRotation = door.rotation.y;
                const endRotation = startRotation + THREE.MathUtils.degToRad(90);
                const rotationDuration = 800;
                const rotationStartTime = performance.now();

                const animateDoorRotation = (currentTime) => {
                    const elapsedTime = currentTime - rotationStartTime;
                    const t = Math.min(elapsedTime / rotationDuration, 1);

                    door.rotation.y = THREE.MathUtils.lerp(startRotation, endRotation, t);

                    if (t < 1) {
                        requestAnimationFrame(animateDoorRotation);
                    }
                };

                requestAnimationFrame(animateDoorRotation);
            }

            const start = controls.target.clone();
            const end = center.clone();
            const duration = 1500;
            const startTime = performance.now();

            const animateTransition = (currentTime) => {
                const elapsedTime = currentTime - startTime;
                const t = Math.min(elapsedTime / duration, 1);

                controls.target.lerpVectors(start, end, t);
                controls.update();

                if (t < 1) {
                    requestAnimationFrame(animateTransition);
                } else {
                    const distanceStart = distance.clone();
                    const distanceEnd = distanceCenter.clone();
                    const distanceDuration = 1000;
                    const distanceStartTime = performance.now();

                    const animateDistance = (currentDistanceTime) => {
                        const distanceElapsedTime = currentDistanceTime - distanceStartTime;
                        const distanceT = Math.min(distanceElapsedTime / distanceDuration, 1);

                        distance.lerpVectors(distanceStart, distanceEnd, distanceT);
                        camera.position.copy(target.clone().add(distance));
                        controls.update();

                        if (distanceT < 1) {
                            requestAnimationFrame(animateDistance);
                        } else {
                            if (door) {
                                const closeStartRotation = door.rotation.y;
                                const closeEndRotation = closeStartRotation - THREE.MathUtils.degToRad(90);
                                const closeRotationDuration = 800;
                                const closeRotationStartTime = performance.now();

                                const animateDoorClose = (closeCurrentTime) => {
                                    const closeElapsedTime = closeCurrentTime - closeRotationStartTime;
                                    const closeT = Math.min(closeElapsedTime / closeRotationDuration, 1);

                                    door.rotation.y = THREE.MathUtils.lerp(closeStartRotation, closeEndRotation, closeT);

                                    if (closeT < 1) {
                                        requestAnimationFrame(animateDoorClose);
                                    } else {
                                        // Play the soundtrack when the camera is done moving
                                        if (audioRef.current) {
                                            audioRef.current.play();
                                        }

                                        setShouldPrintHomeContent(true);
                                    }
                                };

                                requestAnimationFrame(animateDoorClose);
                            }
                        }
                    };

                    requestAnimationFrame(animateDistance);
                }
            };

            requestAnimationFrame(animateTransition);
        };

        if (enterButton) {
            enterButton.addEventListener('click', onEnterClick);
        }

        // Add Raycaster and Mouse
        const raycaster = new THREE.Raycaster();
        const mouse = new THREE.Vector2();

        const onMouseClick = (event) => {
            // Get the navbarDesktop height
            const navbarDesktop = document.querySelector('.navbarDesktop');
            const navbarHeight = navbarDesktop ? navbarDesktop.offsetHeight : 0;

            // Calculate mouse position in normalized device coordinates
            mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
            mouse.y = -((event.clientY - navbarHeight) / window.innerHeight) * 2 + 1;

            // Update the raycaster with the camera and mouse position
            raycaster.setFromCamera(mouse, camera);

            // Enable the raycaster to detect objects on layer 2 (hitboxes)
            camera.layers.enable(2); // Ensure the camera renders layer 2
            raycaster.layers.set(2); // Set the raycaster to detect layer 2


            // Check for intersections
            const intersects = raycaster.intersectObjects(newScene.children, true);
            for (let i = 0; i < intersects.length; i++) {
                const objectName = intersects[i].object.name;
                if (objectName.startsWith('hitbox')) {
                    console.log('Clicked on', objectName);
                    setClickedObject(objectName.replace('hitbox', '')); // Update state with clicked object name

                    // Make the .object element visible
                    const objectElement = document.querySelector('.object');
                    if (objectElement) {
                        objectElement.style.display = 'block';
                    }
                    break;
                }
            }
        };

        // Add event listener for mouse click
        window.addEventListener('click', onMouseClick);

        return () => {
            window.removeEventListener('resize', onResize);
            if (enterButton) {
                enterButton.removeEventListener('click', onEnterClick);
            }
            document.body.removeChild(renderer.domElement);
            // Clean up event listener
            window.removeEventListener('click', onMouseClick);
        };
    }, []);

    return (
        <>
            <div id='loadingScreen'><img src="/images/logo.svg" alt="" /></div>
            <div className='home'>
                <h1>{content.titrePage1}<span className='accent'>{content.titrePage2}</span></h1>
                <span className='ringbell'>
                    <button id="enter">{content.ringbell}</button>
                    <Link to="/booking">{content.book}</Link>
                </span>
            </div>
            {shouldPrintHomeContent && printHomeContent()}
            <AnswerPanel content={content} />
            {clickedObject && <Object content={content} name={clickedObject}/>}
        </>
    );
}

export default Home;
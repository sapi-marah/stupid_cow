export const sc = {
    player : {
        FirstPersonController : {
            create : function(camera, speed, size) {
                return {
                    type : 'FirstPerson',
                    sensitivity : 2.5,
                    speed : speed,
                    size : {
                        x : size.x,
                        y : size.y,
                        z : size.z
                    },
                    object : camera,
                    movement : function() {
                        let player = this;
                        return {
                            forward : function(delta) {
                                player.object.translateZ(-player.speed * delta);
                            },
                            backward : function(delta) {
                                player.object.translateZ(player.speed * delta);
                            },
                            rotate : {
                                right : function(delta) {
                                    player.object.rotateY(-player.sensitivity * delta);
                                },
                                left : function(delta) {
                                    player.object.rotateY(player.sensitivity * delta);
                                }
                            }
                        };
                    }
                };
            }
        },
        collision : function() {
            return {
                update : function(object, player, InputKey, delta, THREE) {
                    let object_collision_box = new THREE.Box3().setFromObject(object);
                    let camera_collision_box = new THREE.Box3().setFromCenterAndSize(player.object.position, new THREE.Vector3(player.size.x, player.size.y, player.size.z));
                    if (camera_collision_box.intersectsBox(object_collision_box)) {
                        if (InputKey === 'w' || InputKey === 'W') {
                            player.movement().backward(delta);
                        }
                        if (InputKey === 's' || InputKey === 'S') {
                            player.movement().forward(delta);
                        }
                    }
                },
                updateGroup : function(group, player, InputKey, delta, THREE, disincludedObjects) {
                    for (let object of group) {
                        if (!disincludedObjects.includes(object)) {
                            this.update(object, player, InputKey, delta, THREE);
                        }
                    }
                } 
            };
        }
    },
    keyboard : {
        MovementKeyboard : {
            create : function() {
                return {
                    w : false,
                    s : false,
                    ArrowRight : false,
                    ArrowLeft : false
                };
            }
        }
    },
    gui : {
        set : function(sprite, offset, player) {
            sprite.renderOrder = 999;
            sprite.material.depthTest = false;
            sprite.position.copy(offset);
            player.object.localToWorld(sprite.position);
            return function(sprite, offset, player) {
                sprite.position.copy(offset);
                player.object.localToWorld(sprite.position);
            };
        }
    }
};

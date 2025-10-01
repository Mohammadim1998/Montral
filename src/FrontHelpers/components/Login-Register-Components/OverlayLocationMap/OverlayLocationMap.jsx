import React, {
    useState,
    useCallback,
    useEffect,
    useRef,
    useContext,
} from 'react'
import Pin from './pin'

import GeocoderControl from './GeocoderControl'
import Map, { Marker, NavigationControl } from 'react-map-gl'
import 'mapbox-gl/dist/mapbox-gl.css'
import FrontLang from '../../../Funcs/Langs/FrontLang'
import GpsSVG from '../../../images/GpsSVG'
import { BusinessDashboard } from '../../../../context/BusinessDashboardProvider'
import { toast } from 'react-toastify'

const TOKEN =
    'pk.eyJ1IjoibW9ydGV6YTEzNzNjaXZpbCIsImEiOiJjazhwZ3AzamgxM3lhM2txejNhdDh0aXF0In0.JK1CQ88CZT_1XkEBZXE7LA'

const initialViewState = {
    latitude: 35.698577403056646,
    longitude: 51.402115467829105,
    zoom: 3.5,
}

export default function OverlayLocationMap({
    LocationMetrix,
    setLocationMetrix,
    setConfirmLocationAddress,
    setOnOpenMap,
    profilePage,
}) {
    const { isMobile } = useContext(BusinessDashboard)
    const [marker, setMarker] = useState(
        LocationMetrix && LocationMetrix.latitude && LocationMetrix.longitude
            ? LocationMetrix
            : {
                  latitude: 35.698577403056646,
                  longitude: 51.402115467829105,
              }
    )
    const lng = FrontLang('login-register')
    const mapRef = useRef(null)
    useEffect(() => {
        setLocationMetrix(marker)
    }, [marker])

    const [events, logEvents] = useState({})

    const onMarkerDragStart = useCallback((event) => {
        logEvents((_events) => ({ ..._events, onDragStart: event.lngLat }))
    }, [])

    const onMarkerDrag = useCallback((event) => {
        const { lng, lat } = event.lngLat;
        if (isNaN(lng) || isNaN(lat)) {
            console.error('Invalid coordinates:', event.lngLat);
            return;
        }
        logEvents((_events) => ({ ..._events, onDrag: event.lngLat }));
        setMarker({
            longitude: lng,
            latitude: lat,
            isPublic: true,
        });
    }, []);

    const onMarkerDragEnd = useCallback((event) => {
        logEvents((_events) => ({ ..._events, onDragEnd: event.lngLat }))
    }, [])

    const onMapClick = useCallback((event) => {
        const { lngLat } = event
        const { lat, lng } = lngLat

        setMarker({
            latitude: lat,
            longitude: lng,
            isPublic: true,
        })
    }, [])

    // **** Locate the user section
    const handleLocateUser = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const { latitude, longitude } = position.coords
                    console.log({ position: position.coords })
                    setMarker({ latitude, longitude, isPublic: true })

                    if (mapRef.current) {
                        mapRef.current.flyTo({
                            center: [longitude, latitude],
                            zoom: 14,
                            essential: true,
                        })
                    }
                },
                (error) => {
                    console.error('Error getting user location:', error)
                },
                {
                    enableHighAccuracy: true,
                    timeout: 10000,
                }
            )
        } else {
            alert('Geolocation is not supported by your browser.')
        }
    }
    useEffect(() => {
        setLocationMetrix(marker)
        console.log('Current Marker:', marker)
    }, [marker])

    const confirmLocationHandler = () => {
        setConfirmLocationAddress(true)
        setOnOpenMap((prev) => !prev)
        profilePage ? toast.success('آدرس با موفقیت ثبت شد') : null
    }

    return (
        <>
            <Map
                ref={mapRef}
                mapLib={import('mapbox-gl')}
                initialViewState={
                    initialViewState
                }
                mapboxAccessToken={TOKEN}
                mapStyle="mapbox://styles/mapbox/streets-v9"
                onClick={onMapClick}
                style={{
                    height: `${isMobile ? '90%' : '86%'}`,
                    width: '100%',
                    position: 'relative',
                }}
            >
                <button
                    onClick={handleLocateUser}
                    className="absolute font-iranSans text-[16px] text-[#5D38DE] w-[156px] top-[32px] right-[24px] z-30  text-center px-5 py-2 rounded-lg h-[40px] flex flex-row-reverse justify-center items-center gap-1 bg-white"
                >
                    {lng('currentLocation')}
                    <GpsSVG />
                </button>
                <GeocoderControl
                    setMarker={setMarker}
                    marker={marker}
                    mapboxAccessToken={TOKEN}
                    position="bottom-left"
                    placeholder={lng('addresSearch')}
                    flyTo={true}
                    // onResult={(evt) => {
                    //   console.log("Search result:", evt.result);
                    //   const { center } = evt.result;
                    //   if (center) {
                    //     setMarker({
                    //       latitude: center[1],
                    //       longitude: center[0],
                    //     });
                    //   }
                    // }}
                />
                <Marker
                    anchor="top"
                    longitude={marker.longitude}
                    latitude={marker.latitude}
                    // offsetTop={-20}
                    // offsetLeft={-10}
                    draggable
                    onDragStart={onMarkerDragStart}
                    onDrag={onMarkerDrag}
                    onDragEnd={onMarkerDragEnd}
                >
                    <Pin size={20} />
                </Marker>
                <div className="absolute w-full font-iranSans  bottom-[24px] z-30  flex justify-center items-center">
                    <button
                        onClick={confirmLocationHandler}
                        className=" font-iranSans text-[15px]  text-white w-[156px]  z-30  text-center px-5 py-2 rounded-lg h-[40px] flex flex-row-reverse justify-center items-center gap-1 bg-primary"
                    >
                        {lng('registerLocation')}
                    </button>
                </div>
                <NavigationControl />
            </Map>
        </>
    )
}

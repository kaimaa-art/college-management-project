import { MapContainer, TileLayer, Marker } from "react-leaflet"
import "leaflet/dist/leaflet.css"
import "../routerCss/locationPicker.css"

const LocationPicker = ({ selectedLocation }) => {

    const defaultLocation = [
        23.3441,
        85.3096
    ]

    return (

        <div className="lp-wrapper">

            <div className="lp-card">

                <div className="lp-header">

                    <h3 className="lp-title">
                        Selected Location
                    </h3>

                    <p className="lp-subtitle">
                        Preview of selected map location
                    </p>

                </div>

                <MapContainer
                    center={
                        selectedLocation
                            ?
                            [
                                selectedLocation.lat,
                                selectedLocation.lng
                            ]
                            :
                            defaultLocation
                    }
                    zoom={13}
                    className="lp-map"
                >

                    <TileLayer
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />

                    {
                        selectedLocation &&

                        (
                            <Marker
                                position={[
                                    selectedLocation.lat,
                                    selectedLocation.lng
                                ]}
                            />
                        )
                    }

                </MapContainer>

            </div>

        </div>

    )

}

export default LocationPicker
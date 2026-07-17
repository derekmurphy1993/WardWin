import React, { useEffect, useRef, useState } from "react";
import { MapContainer, TileLayer, GeoJSON } from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { geojsonData } from "./data/Ward_2023.js";

// Need to clean up "," issues
// import { alderData } from "./data/Alderman_info.csv";

// geojsonData.features.forEach(function (feature) {
// 	const matchedRow = alderData.find((alder) => alder.ward === feature.properties.ward);

// 	if (matchedRow) {
// 		// Merge CSV fields into the GeoJSON properties
// 		feature.properties.alder = matchedRow;
// 	}
// });

const DEFAULT_CENTER = [41.8781, -87.6298];

function setAreaInteraction(feature, layer) {
	const name = feature.properties.ward;
	const alder = feature.properties.alder?.name || "Unknown";
	// feature.properties.ward;
	// layer edits go here
	layer.bindPopup(
		`<div style="text-align:center;"><strong> WARD ${name}: ${alder} </strong> <br /> </div>`,
	);

	layer.on("click", () => {
		// if (selectedLayerRef.current && selectedLayerRef.current !== layer) {
		// 	selectedLayerRef.current.setStyle(selectedLayerRef.current.baseStyle);
		// }

		// layer.setStyle(selectedStyle);
		// selectedLayerRef.current = layer;
		layer.openPopup();
	});
}

export default function App() {
	return (
		<main className="app-shell">
			<section className="map-panel" aria-label="OpenStreetMap Leaflet demo">
				<MapContainer className="map-canvas" center={[41.8781, -87.6298]} zoom={12}>
					<TileLayer
						attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
						url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
					/>
					<GeoJSON data={geojsonData} onEachFeature={setAreaInteraction} key={``} />
				</MapContainer>
			</section>

			<aside className="details-panel">
				<p className="eyebrow">WardWin</p>
				<h2>Leaflet map starter</h2>
				<p>
					A basic Vite React app with a full-page Leaflet map using OpenStreetMap tiles,
					centered on Chicago and ready for markers, search, or geolocation.
				</p>
			</aside>
		</main>
	);
}

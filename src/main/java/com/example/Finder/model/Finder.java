package com.example.Finder.model;

import jakarta.persistence.*;
import org.springframework.data.mongodb.core.mapping.Document;

@Document (collection = "business")
@Entity
public class Finder {
    @Id
    @GeneratedValue (strategy = GenerationType.AUTO)
    @Column (name = "_id")
    private String _id;
    @GeneratedValue (strategy = GenerationType.AUTO)
    @Column (name = "bid")
    private long bid;
    private String address;
    private String city;
    private String state;
    private String country;
    private float latitude;
    private float longitude;

    public String get_id() {
        return _id;
    }

    public void set_id(String _id) {
        this._id = _id;
    }

    public long getBusiness() {
        return bid;
    }

    public void setBusiness(int bid) {
        this.bid = bid;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public String getCity() {
        return city;
    }

    public void setCity(String city) {
        this.city = city;
    }

    public String getState() {
        return state;
    }

    public void setState(String state) {
        this.state = state;
    }

    public String getCountry() {
        return country;
    }

    public void setCountry(String country) {
        this.country = country;
    }

    public float getLatitude() {
        return latitude;
    }

    public void setLatitude(float latitude) {
        this.latitude = latitude;
    }

    public float getLongitude() {
        return longitude;
    }

    public void setLongitude(float longitude) {
        this.longitude = longitude;
    }


}

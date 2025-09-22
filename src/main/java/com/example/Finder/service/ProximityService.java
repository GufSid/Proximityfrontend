package com.example.Finder.service;

import com.example.Finder.model.Finder;
import java.util.List;

public interface ProximityService {

    abstract List<Finder> getallbusiness();
    abstract void addBusiness(Finder business);
    abstract  void updateBusiness (long bid, Finder oldrecord);
    abstract void deleteBusiness (long bid);
    abstract Finder findBybid(long bid);
    abstract List <Finder> findBycountry(String country);
    abstract List <Finder> findBusinessWithinSquare(float latitude, float longitude, float radius);
}

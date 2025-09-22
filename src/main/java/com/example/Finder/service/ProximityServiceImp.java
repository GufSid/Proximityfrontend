package com.example.Finder.service;

import com.example.Finder.model.Finder;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.example.Finder.repository.ProximityRepo;
import java.util.List;

@Service
public class ProximityServiceImp implements ProximityService{

    @Autowired
    private ProximityRepo proximityRepo;

    @Override
    public List<Finder> getallbusiness() {
        return proximityRepo.findAll();
    }

    @Override
    public void addBusiness(Finder business) {
        proximityRepo.save(business);
    }

    @Override
    public void updateBusiness(long bid, Finder oldrecord) {
        Finder record = proximityRepo.findBybid(bid);
        boolean isupdate = false;

        if (oldrecord.getAddress() != null){
            isupdate = true;
            record.setAddress(oldrecord.getAddress());
        }

        if (oldrecord.getCity() != null){
            isupdate = true;
            record.setCity(oldrecord.getCity());
        }

        if (oldrecord.getState() != null){
            isupdate = true;
            record.setState(oldrecord.getState());
        }

        if (oldrecord.getCountry() != null){
            isupdate = true;
            record.setCountry(oldrecord.getCountry());
        }

        if (oldrecord.getLatitude() != 0.0F){
            isupdate = true;
            record.setLatitude(oldrecord.getLatitude());
        }

        if (oldrecord.getLongitude() != 0.0F){
            isupdate = true;
            record.setLongitude(oldrecord.getLongitude());
        }

        if (isupdate==true)proximityRepo.save(record);

    }

    @Override
    public void deleteBusiness(long bid) {
        Finder record = proximityRepo.findBybid(bid);
        if (record == null)return;
        proximityRepo.delete(record);
    }

    @Override
    public Finder findBybid(long bid) {
        return proximityRepo.findBybid(bid);
    }

    @Override
    public List <Finder> findBycountry(String country) {
        return proximityRepo.findBycountry(country);
    }

    @Override
    public List<Finder> findBusinessWithinSquare(float latitude, float longitude, float radius) {
        return proximityRepo.findBusinessWithinSquare(latitude - radius, latitude + radius, longitude - radius, longitude + radius);
    }


}

package com.example.Finder.repository;

import com.example.Finder.model.Finder;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProximityRepo extends MongoRepository <Finder, Long> {

    abstract Finder findBybid(@Param("name") long bid);

    abstract List<Finder> findBycountry (@Param("name") String country);

    @Query("{'latitude' : {$gte : ?0, $lte : ?1 } , 'longitude' : {$gte : ?2, $lte : ?3} }")
    abstract List<Finder> findBusinessWithinSquare(double minLat, double maxLat, double minLon, double maxLon);

}
